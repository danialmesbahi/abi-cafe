import type { Metadata } from 'next'
import { MenuExperience } from '@/modules/menu/components/MenuExperience'
import { storiesForItems, storyTexts } from '@/modules/content/mentions'
import { offSections } from '@/modules/engine/server'
import { getMenu } from '@/modules/menu/queries'

// The same menu laid out as a printed menu's lines (ItemRow), to compare with the cards on /menu.
// Static like /menu (its own route, so /menu's cached HTML is untouched); not indexed, /menu is the page.
export const revalidate = 3600

export const metadata: Metadata = {
  title: 'منو (فهرستی)',
  alternates: { canonical: '/menu' },
  robots: { index: false, follow: true },
}

export default async function MenuListPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const [{ categories, settings }, texts, off] = await Promise.all([getMenu(locale), storyTexts().catch(() => []), offSections()])
  const stories = storiesForItems(categories.flatMap((c) => c.items), off.includes('journal') ? [] : texts)
  return <MenuExperience categories={categories} settings={settings} rendered={Date.now()} stories={stories} layout="rows" />
}
