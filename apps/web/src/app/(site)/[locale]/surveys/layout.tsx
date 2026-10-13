import { SectionGate } from '@/modules/engine/components/SectionGate'

/** «موتورخانه» decides whether this section is open (see modules/engine). */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <SectionGate id="surveys">{children}</SectionGate>
}
