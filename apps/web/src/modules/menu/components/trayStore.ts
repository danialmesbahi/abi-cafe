'use client'

import { useSyncExternalStore } from 'react'

/**
 * «سینی»: a table's shared shortlist. Not an order: nothing is sent anywhere. Guests pick,
 * see the total, then show one big clear card to the barista. Kept in this browser only.
 */
export interface TrayLine {
  key: string
  slug: string
  title: string
  variant?: string
  price: number | null
  qty: number
  art?: string
  /** sold out (or off the menu) since it was picked: shown struck, left out of the total and the barista's card */
  out?: boolean
}

const KEY = 'abi.tray.v1'
let lines: TrayLine[] = []
let loaded = false
const listeners = new Set<() => void>()

function load() {
  if (loaded || typeof window === 'undefined') return
  loaded = true
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) lines = (JSON.parse(raw) as TrayLine[]).filter((l) => l && l.slug && l.qty > 0).slice(0, 40)
  } catch {
    lines = []
  }
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(lines))
  } catch {
    /* private mode: tray still works for this visit */
  }
  listeners.forEach((l) => l())
}

export const trayKey = (slug: string, variant?: string) => (variant ? `${slug}::${variant}` : slug)

export function addToTray(line: Omit<TrayLine, 'key' | 'qty'>, qty = 1) {
  load()
  const key = trayKey(line.slug, line.variant)
  const found = lines.find((l) => l.key === key)
  lines = found ? lines.map((l) => (l.key === key ? { ...l, qty: Math.min(20, l.qty + qty) } : l)) : [...lines, { ...line, key, qty }]
  save()
}
export function setQty(key: string, qty: number) {
  load()
  lines = qty <= 0 ? lines.filter((l) => l.key !== key) : lines.map((l) => (l.key === key ? { ...l, qty: Math.min(20, qty) } : l))
  save()
}
/** What the menu says now about one item: whether it can be had, and its prices ('' is the plain price). */
export interface TrayStock {
  soldOut: boolean
  prices: Record<string, number | null>
}

/**
 * What the tray checks its lines against, from the menu the page holds: per item, whether it sold
 * out and the price of the plain item ('') and of each version. A version without its own price
 * costs the item's («۱۰۰ عربیکا» on a coffee), never «no price»: that once wiped the price off such a
 * line and left it out of the tray's total.
 */
export function stockOf(items: readonly { slug: string; status: string; price: number | null; variants: readonly { label: string; price: number | null }[] }[]): Map<string, TrayStock> {
  return new Map(items.map((i) => [i.slug, { soldOut: i.status === 'soldOut', prices: { '': i.price, ...Object.fromEntries(i.variants.map((v) => [v.label, v.price ?? i.price])) } }]))
}

/**
 * Brings the tray in step with the menu the page holds now (it refreshes itself when the counter
 * changes something, ui/LiveRefresh.tsx): a line whose item has sold out or left the menu is marked
 * out, and a plain price or a size's price follows the new one. A price made of picked options
 * (beans, milk) keeps what it was.
 */
export function syncTray(stock: Map<string, TrayStock>) {
  load()
  if (!stock.size || !lines.length) return
  let changed = false
  lines = lines.map((l) => {
    const now = stock.get(l.slug)
    const out = !now || now.soldOut
    const key = l.variant ?? ''
    const price = now && key in now.prices ? now.prices[key] : l.price
    if (out === Boolean(l.out) && price === l.price) return l
    changed = true
    return { ...l, out: out || undefined, price }
  })
  if (changed) save()
}

/** The lines as they stand (tests, and anything outside React). */
export function trayLines(): readonly TrayLine[] {
  load()
  return lines
}

export function clearTray() {
  lines = []
  save()
}

const subscribe = (l: () => void) => {
  load()
  listeners.add(l)
  // the list may have been restored from storage after the first (server) render
  queueMicrotask(l)
  return () => listeners.delete(l)
}
const empty: TrayLine[] = []

export function useTray() {
  const items = useSyncExternalStore(
    subscribe,
    () => lines,
    () => empty,
  )
  const live = items.filter((l) => !l.out)
  const count = live.reduce((a, l) => a + l.qty, 0)
  const total = live.reduce((a, l) => a + (l.price ?? 0) * l.qty, 0)
  const hasUnpriced = live.some((l) => l.price === null)
  return { items, live, count, total, hasUnpriced }
}
