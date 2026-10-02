/**
 * The writing desk's own blocks, and the way to and from Payload's Lexical JSON.
 * Shared by the room (client) and its actions (server): no DOM, no server-only imports.
 * Anything the desk cannot edit (a gallery, an unknown node) travels through untouched.
 */

export interface Run {
  text: string
  b?: boolean
  i?: boolean
  href?: string
  br?: boolean
}
export interface FigureImage {
  id: number
  src: string
  thumb: string
}
export type Block =
  | { key: string; kind: 'p' | 'h2' | 'h3' | 'quote'; runs: Run[] }
  | { key: string; kind: 'ul' | 'ol'; items: Run[][] }
  | { key: string; kind: 'pullQuote'; quote: string; attribution: string }
  | { key: string; kind: 'figure'; image: FigureImage | null; caption: string; size: string }
  | { key: string; kind: 'qa'; pairs: { question: string; answer: string }[] }
  | { key: string; kind: 'embed'; url: string; caption: string }
  | { key: string; kind: 'raw'; label: string; node: unknown }

type Lex = { type?: string; tag?: string; text?: string; format?: number | string; listType?: string; fields?: Record<string, unknown>; children?: Lex[]; url?: string }

let n = 0
export const newKey = () => `b${Date.now().toString(36)}${(n++).toString(36)}`

const BOLD = 1
const ITALIC = 2

function runsOf(children: Lex[] = []): Run[] {
  const out: Run[] = []
  for (const c of children) {
    if (c.type === 'text') out.push({ text: c.text ?? '', b: (Number(c.format) & BOLD) > 0 || undefined, i: (Number(c.format) & ITALIC) > 0 || undefined })
    else if (c.type === 'linebreak') out.push({ text: '', br: true })
    else if (c.type === 'link' || c.type === 'autolink') {
      const href = String((c.fields as { url?: string } | undefined)?.url ?? c.url ?? '')
      for (const r of runsOf(c.children)) out.push({ ...r, href })
    } else if (c.children) out.push(...runsOf(c.children))
  }
  return out
}

const imageOf = (v: unknown): FigureImage | null => {
  if (!v || typeof v !== 'object') return null
  const m = v as { id: number; url?: string; sizes?: { thumb?: { url?: string }; card?: { url?: string } } }
  if (!m.url) return null
  return { id: m.id, src: m.sizes?.card?.url || m.url, thumb: m.sizes?.thumb?.url || m.url }
}

/** Lexical → desk blocks. */
export function toBlocks(value: unknown, relative: (u: string) => string = (u) => u): Block[] {
  const root = (value as { root?: Lex } | null)?.root
  const blocks: Block[] = []
  for (const node of root?.children ?? []) {
    const key = newKey()
    if (node.type === 'paragraph') blocks.push({ key, kind: 'p', runs: runsOf(node.children) })
    else if (node.type === 'heading') blocks.push({ key, kind: node.tag === 'h3' ? 'h3' : 'h2', runs: runsOf(node.children) })
    else if (node.type === 'quote') blocks.push({ key, kind: 'quote', runs: runsOf(node.children) })
    else if (node.type === 'list') blocks.push({ key, kind: node.listType === 'number' ? 'ol' : 'ul', items: (node.children ?? []).map((li) => runsOf(li.children)) })
    else if (node.type === 'block' && node.fields) {
      const f = node.fields as Record<string, unknown>
      if (f.blockType === 'pullQuote') blocks.push({ key, kind: 'pullQuote', quote: String(f.quote ?? ''), attribution: String(f.attribution ?? '') })
      else if (f.blockType === 'figure') {
        const img = imageOf(f.image)
        blocks.push({ key, kind: 'figure', image: img ? { ...img, src: relative(img.src), thumb: relative(img.thumb) } : null, caption: String(f.caption ?? ''), size: String(f.size ?? 'wide') })
      } else if (f.blockType === 'qa') blocks.push({ key, kind: 'qa', pairs: ((f.pairs as { question?: string; answer?: string }[]) ?? []).map((p) => ({ question: p.question ?? '', answer: p.answer ?? '' })) })
      else if (f.blockType === 'embed') blocks.push({ key, kind: 'embed', url: String(f.url ?? ''), caption: String(f.caption ?? '') })
      else blocks.push({ key, kind: 'raw', label: f.blockType === 'gallery' ? 'گالری عکس' : 'بخش ویژه', node })
    } else blocks.push({ key, kind: 'raw', label: 'بخش ویژه', node })
  }
  return blocks
}

const SAFE_HREF = /^(https?:\/\/|mailto:|tel:|\/)/i

function lexText(runs: Run[]) {
  const out: Lex[] = []
  const text = (r: Run) => ({ type: 'text', version: 1, text: r.text.slice(0, 20000), format: (r.b ? BOLD : 0) | (r.i ? ITALIC : 0), detail: 0, mode: 'normal', style: '' })
  for (let k = 0; k < runs.length; k++) {
    const r = runs[k]!
    if (r.br) {
      out.push({ type: 'linebreak', version: 1 } as Lex)
      continue
    }
    if (!r.text) continue
    if (r.href && SAFE_HREF.test(r.href)) {
      const group: Run[] = [r]
      while (runs[k + 1]?.href === r.href && !runs[k + 1]!.br) group.push(runs[++k]!)
      out.push({ type: 'link', version: 3, direction: 'rtl', format: '', indent: 0, fields: { url: r.href, newTab: /^https?:/.test(r.href), linkType: 'custom' }, children: group.map(text) } as Lex)
    } else out.push(text(r) as Lex)
  }
  return out
}

const el = (type: string, children: Lex[], extra: Record<string, unknown> = {}) => ({ type, version: 1, direction: 'rtl', format: '', indent: 0, children, ...extra })
const blockNode = (fields: Record<string, unknown>) => ({ type: 'block', version: 2, format: '', fields: { id: newKey().slice(0, 24), blockName: '', ...fields } })

/** Desk blocks → Lexical (server validates and limits what it accepts). */
export function toLexical(blocks: Block[]) {
  const children: unknown[] = []
  for (const b of blocks.slice(0, 400)) {
    switch (b.kind) {
      case 'p':
        children.push(el('paragraph', lexText(b.runs), { textFormat: 0 }))
        break
      case 'h2':
      case 'h3':
        children.push(el('heading', lexText(b.runs), { tag: b.kind }))
        break
      case 'quote':
        children.push(el('quote', lexText(b.runs)))
        break
      case 'ul':
      case 'ol':
        children.push(el('list', b.items.map((it, k) => el('listitem', lexText(it), { value: k + 1 })), { listType: b.kind === 'ol' ? 'number' : 'bullet', start: 1, tag: b.kind }))
        break
      case 'pullQuote':
        if (b.quote.trim()) children.push(blockNode({ blockType: 'pullQuote', quote: b.quote.trim().slice(0, 600), attribution: b.attribution.trim().slice(0, 120) }))
        break
      case 'figure':
        if (b.image) children.push(blockNode({ blockType: 'figure', image: b.image.id, caption: b.caption.trim().slice(0, 300), size: ['inline', 'wide', 'full', 'margin'].includes(b.size) ? b.size : 'wide' }))
        break
      case 'qa': {
        const pairs = b.pairs.filter((p) => p.question.trim() && p.answer.trim()).map((p) => ({ question: p.question.trim().slice(0, 600), answer: p.answer.trim().slice(0, 4000) }))
        if (pairs.length) children.push(blockNode({ blockType: 'qa', pairs }))
        break
      }
      case 'embed':
        if (/^https:\/\/(www\.)?(youtube\.com|youtu\.be|aparat\.com|vimeo\.com|instagram\.com)\//.test(b.url.trim())) children.push(blockNode({ blockType: 'embed', url: b.url.trim(), caption: b.caption.trim().slice(0, 300) }))
        break
      case 'raw':
        children.push(b.node)
        break
    }
  }
  return { root: { type: 'root', version: 1, direction: 'rtl', format: '', indent: 0, children } }
}
