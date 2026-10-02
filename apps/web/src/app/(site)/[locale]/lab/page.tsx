import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { DesignLab } from '@/modules/lab/DesignLab'

export const metadata: Metadata = {
  title: 'آزمایشگاه آبی',
  robots: { index: false, follow: false },
}

/**
 * «آزمایشگاه آبی»: live studies of buttons, bars and menus to choose from before they reach
 * the site. Never part of a production build unless DESIGN_LAB=true is set on purpose.
 */
export default function LabPage() {
  if (process.env.NODE_ENV === 'production' && process.env.DESIGN_LAB !== 'true') notFound()
  return <DesignLab />
}
