import { SectionGate } from '@/modules/engine/components/SectionGate'
import { daypartNow } from '@/modules/site/daypart'
import { SeaScene } from '@/modules/surveys/components/Sea'

/**
 * «موتورخانه» decides whether this section is open (see modules/engine). The sea belongs to the section, not
 * to a page of it: going from the list to a survey keeps the same harbour on screen, waves and all.
 */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SectionGate id="surveys">
      <SeaScene initialPart={daypartNow()}>{children}</SeaScene>
    </SectionGate>
  )
}
