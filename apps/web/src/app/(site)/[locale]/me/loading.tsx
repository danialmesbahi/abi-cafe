import { Skel } from '@/ui/Skeleton'

const box = { display: 'block', borderRadius: 'var(--r-3)' }

/** The profile's outline while it is read: the same three blocks the page starts with. */
export default function Loading() {
  return (
    <div className="wrap" style={{ display: 'grid', gap: 'var(--s2)', maxWidth: '62rem', paddingBlock: 'var(--s2)' }}>
      <Skel kind="block" style={{ ...box, height: 90 }} />
      <Skel kind="block" style={{ ...box, height: 50 }} />
      <Skel kind="block" style={{ ...box, height: 240 }} />
    </div>
  )
}
