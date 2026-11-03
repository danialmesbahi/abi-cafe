'use client'
import { usePathname } from 'next/navigation'
import { hasFooter } from './footerPages'

/** Shows the footer (rendered on the server, passed in) only on the pages listed in footerPages.ts. */
export function FooterGate({ children }: { children: React.ReactNode }) {
  return hasFooter(usePathname()) ? children : null
}
