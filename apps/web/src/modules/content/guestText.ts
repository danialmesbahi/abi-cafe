import { newKey, toBlocks, toLexical, type Block, type Run } from './deskBlocks'

/**
 * A guest writes in one plain box; three marks at the start of a line shape it: `## ` a heading,
 * `> ` a quote, `- ` a list line. This turns that text into the desk's blocks (and so into Payload's
 * rich text) and back, so a story the café returns opens again just as its writer left it.
 * Client-safe: the writing page previews with it.
 */
const run = (text: string): Run[] => [{ text }]

export function textToBlocks(text: string): Block[] {
  const out: Block[] = []
  const paragraph: string[] = []
  const flush = () => {
    if (!paragraph.length) return
    const runs: Run[] = []
    paragraph.forEach((line, n) => {
      if (n) runs.push({ text: '', br: true })
      runs.push({ text: line })
    })
    out.push({ key: newKey(), kind: 'p', runs })
    paragraph.length = 0
  }
  for (const raw of text.replace(/\r\n?/g, '\n').split('\n')) {
    const line = raw.trim()
    const mark = /^(##|>|-|•)\s+(.+)$/.exec(line)
    if (!line) flush()
    else if (!mark) paragraph.push(line)
    else {
      flush()
      const words = mark[2]!
      if (mark[1] === '##') out.push({ key: newKey(), kind: 'h2', runs: run(words) })
      else if (mark[1] === '>') out.push({ key: newKey(), kind: 'quote', runs: run(words) })
      else {
        const last = out[out.length - 1]
        if (last?.kind === 'ul') last.items.push(run(words))
        else out.push({ key: newKey(), kind: 'ul', items: [run(words)] })
      }
    }
  }
  flush()
  return out
}

export const textToLexical = (text: string) => toLexical(textToBlocks(text))

const words = (runs: Run[]) => runs.map((r) => (r.br ? '\n' : r.text)).join('')

export function lexicalToText(value: unknown): string {
  return toBlocks(value)
    .map((b) => {
      if (b.kind === 'p') return words(b.runs)
      if (b.kind === 'h2' || b.kind === 'h3') return `## ${words(b.runs)}`
      if (b.kind === 'quote') return `> ${words(b.runs)}`
      if (b.kind === 'ul' || b.kind === 'ol') return b.items.map((i) => `- ${words(i)}`).join('\n')
      return ''
    })
    .filter(Boolean)
    .join('\n\n')
}

/** The first sentences of a story, as the line under its title until the café writes a better one. */
export function firstLines(text: string, max = 200): string {
  const plain = textToBlocks(text).find((b) => b.kind === 'p')
  const s = plain && 'runs' in plain ? words(plain.runs).replace(/\s+/g, ' ').trim() : ''
  if (s.length <= max) return s
  const cut = s.slice(0, max)
  const stop = Math.max(cut.lastIndexOf('.'), cut.lastIndexOf('؟'), cut.lastIndexOf('!'))
  return stop > 60 ? cut.slice(0, stop + 1) : `${cut.slice(0, cut.lastIndexOf(' '))}…`
}
