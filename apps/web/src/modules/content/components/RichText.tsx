import { RichText as LexicalRichText, type JSXConvertersFunction } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import type { Media } from '@/payload-types'
import { MediaImage } from '@/ui/MediaImage'
import { Embed } from './Embed'
import styles from './article.module.css'

type FigureFields = { image: Media | number; caption?: string; size?: 'inline' | 'wide' | 'full' | 'margin' }
type GalleryFields = { title?: string; layout?: 'strip' | 'contact'; images?: { image: Media | number; caption?: string; id?: string }[] }
type BlockNode = { node: { fields: Record<string, unknown> } }
type QAFields = { pairs?: { question: string; answer: string; id?: string }[] }

const converters = (idOf?: Map<unknown, string>): JSXConvertersFunction => ({ defaultConverters }) => ({
  ...defaultConverters,
  // each part of the story has its own address, for the contents list and for a link to that very part
  heading: ({ node, nodesToJSX }) => {
    const Tag = node.tag
    return <Tag id={idOf?.get(node)}>{nodesToJSX({ nodes: node.children })}</Tag>
  },
  blocks: {
    figure: ({ node }: BlockNode) => {
      const f = node.fields as unknown as FigureFields
      const size = f.size ?? 'wide'
      return (
        <figure className={styles.figure} data-size={size}>
          <MediaImage media={f.image} sizes={size === 'full' ? '100vw' : size === 'wide' ? '(min-width: 1100px) 1000px, 100vw' : '(min-width: 700px) 640px, 100vw'} />
          {f.caption && <figcaption>{f.caption}</figcaption>}
        </figure>
      )
    },
    gallery: ({ node }: BlockNode) => {
      const g = node.fields as unknown as GalleryFields
      return (
        <section className={styles.gallery} data-layout={g.layout ?? 'strip'} aria-label={g.title || 'گالری'}>
          {g.title && <h3 className={styles.galleryTitle}>{g.title}</h3>}
          <ul>
            {(g.images ?? []).map((it, i) => (
              <li key={it.id ?? i}>
                <figure>
                  <MediaImage media={it.image} sizes="(min-width: 900px) 40vw, 80vw" />
                  {it.caption && <figcaption>{it.caption}</figcaption>}
                </figure>
              </li>
            ))}
          </ul>
        </section>
      )
    },
    embed: ({ node }: BlockNode) => {
      const e = node.fields as unknown as { url: string; caption?: string }
      return <Embed url={e.url} caption={e.caption} />
    },
    pullQuote: ({ node }: BlockNode) => {
      const q = node.fields as unknown as { quote: string; attribution?: string }
      return (
        <figure className={styles.pull}>
          <blockquote className="display">{q.quote}</blockquote>
          {q.attribution && <figcaption>{q.attribution}</figcaption>}
        </figure>
      )
    },
    qa: ({ node }: BlockNode) => {
      const qa = node.fields as unknown as QAFields
      return (
        <dl className={styles.qa}>
          {(qa.pairs ?? []).map((p, i) => (
            <div key={p.id ?? i}>
              <dt>{p.question}</dt>
              <dd>{p.answer}</dd>
            </div>
          ))}
        </dl>
      )
    },
  },
})

export function RichText({ data, idOf }: { data: unknown; idOf?: Map<unknown, string> }) {
  if (!data) return null
  return <LexicalRichText data={data as SerializedEditorState} converters={converters(idOf)} className={styles.prose} disableContainer={false} />
}
