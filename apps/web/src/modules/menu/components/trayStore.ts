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
  const count = items.reduce((a, l) => a + l.qty, 0)
  const total = items.reduce((a, l) => a + (l.price ?? 0) * l.qty, 0)
  const hasUnpriced = items.some((l) => l.price === null)
  return { items, count, total, hasUnpriced }
}
