type LexNode = { type?: string; text?: string; children?: LexNode[]; fields?: Record<string, unknown> }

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
