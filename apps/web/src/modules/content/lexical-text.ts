import { slugify } from '@/lib/slugify'

type LexNode = { type?: string; tag?: string; text?: string; children?: LexNode[]; fields?: Record<string, unknown> }

/** Flatten Lexical JSON into plain text (reading time, meta descriptions, llms.txt). */
export function lexicalToPlainText(value: unknown): string {
  const root = (value as { root?: LexNode } | null | undefined)?.root
  if (!root) return ''
  const out: string[] = []
  const walk = (n: LexNode) => {
    if (typeof n.text === 'string') out.push(n.text)
    if (n.type === 'block' && n.fields) {
      const f = n.fields as { quote?: string; pairs?: { question?: string; answer?: string }[] }
      if (f.quote) out.push(f.quote)
      f.pairs?.forEach((p) => out.push(p.question ?? '', p.answer ?? ''))
    }
    n.children?.forEach(walk)
    if (['paragraph', 'heading', 'listitem', 'quote'].includes(n.type ?? '')) out.push('\n')
  }
  walk(root)
  return out.join(' ').replace(/[ \t]+\n/g, '\n').replace(/\s{3,}/g, '\n\n').trim()
}

export interface Heading {
  id: string
  text: string
}

/**
 * A story's headings with the address each one gets (#نسبت-آب-و-قهوه): what its contents list links
 * to, and what a search or answer engine can point at. Keyed by the node too, so the renderer
 * writes the same ids.
 */
export function headingsOf(value: unknown): { list: Heading[]; idOf: Map<unknown, string> } {
  const list: Heading[] = []
  const idOf = new Map<unknown, string>()
  const used = new Set(['article', 'article-title', 'notes', 'main'])
  const words = (n: LexNode): string => n.text ?? (n.children ?? []).map(words).join('')
  for (const n of (value as { root?: LexNode } | null | undefined)?.root?.children ?? []) {
    if (n.type !== 'heading' || n.tag !== 'h2') continue
    const text = words(n).trim()
    if (!text) continue
    const base = slugify(text) || 'bakhsh'
    let id = base
    for (let k = 2; used.has(id); k++) id = `${base}-${k}`
    used.add(id)
    idOf.set(n, id)
    list.push({ id, text })
  }
  return { list, idOf }
}
