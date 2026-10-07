/**
 * A drink's choices: its versions (each with its own price) and its groups of options
 * («دانه»: عربیکا، ترکیبی؛ «شیر»: معمولی، بادام +۲۰٬۰۰۰). Plain functions shared by the card's
 * pop-over and the item's sheet, so both price and name a pick the same way.
 */

import { formatPrice } from '@/lib/persian'

export interface ChoiceOptionVM {
  label: string
  /** what it changes in the price: more (+) or less (−); null or 0 = no change */
  extra: number | null
  /** out today: shown, not pickable */
  out?: boolean
}
export interface ChoiceGroupVM {
  name: string
  options: ChoiceOptionVM[]
}

interface Choosable {
  price: number | null
  variants: { label: string; price: number | null }[]
  choices: ChoiceGroupVM[]
}

/** One row on screen: the versions first («نسخه»), then each group. */
export interface ChoiceRow {
  name: string
  options: { label: string; note: number | null; out?: boolean }[]
}

export function choiceRows(item: Choosable): ChoiceRow[] {
  const rows: ChoiceRow[] = []
  if (item.variants.length) rows.push({ name: 'نسخه', options: item.variants.map((v) => ({ label: v.label, note: null })) })
  for (const g of item.choices) if (g.options.length) rows.push({ name: g.name, options: g.options.map((o) => ({ label: o.label, note: o.extra || null, out: o.out })) })
  return rows
}

/** Something to pick: more than one version, or a group with more than one option. */
export const needsChoice = (item: Choosable) => choiceRows(item).some((r) => r.options.length > 1)

/** The first option that is not out, in every row. */
export const defaultPicks = (item: Choosable) => choiceRows(item).map((r) => Math.max(0, r.options.findIndex((o) => !o.out)))

export interface Pick {
  /** what the tray and the barista read: «دبل، عربیکا، شیر بادام» */
  label?: string
  price: number | null
}

export function pickOf(item: Choosable, picks: number[]): Pick {
  const rows = choiceRows(item)
  const labels = rows.map((r, n) => r.options[picks[n] ?? 0]?.label).filter(Boolean) as string[]
  const v = item.variants.length ? item.variants[picks[0] ?? 0] : undefined
  const base = v?.price ?? item.price
  const groupsFrom = item.variants.length ? 1 : 0
  const extra = item.choices.reduce((a, g, n) => a + (g.options[picks[n + groupsFrom] ?? 0]?.extra ?? 0), 0)
  return { label: labels.length ? labels.join('، ') : undefined, price: base === null ? null : Math.max(0, base + extra) }
}

/** «+۲۰٬۰۰۰» or «−۱۰٬۰۰۰» on an option's key (a real minus sign, not a hyphen). */
export const signedPrice = (n: number) => `${n > 0 ? '+' : '−'}${formatPrice(Math.abs(n))}`
