import type { CollectionBeforeChangeHook, Config, GlobalBeforeChangeHook } from 'payload'
import { cleanFa } from './persian'

/** Keys whose values are never prose: secrets, addresses and file names stay byte for byte. */
const KEEP = new Set(['password', 'confirm-password', 'email', 'filename', 'url', 'thumbnailURL', 'mimeType', 'prefix'])
const NEEDS = /[ٔۀيىك]/

function clean(value: unknown, key?: string): unknown {
  if (key && KEEP.has(key)) return value
  if (typeof value === 'string') return NEEDS.test(value) ? cleanFa(value) : value
  if (Array.isArray(value)) return value.map((v) => clean(v))
  if (value && typeof value === 'object' && !(value instanceof Date)) {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value)) out[k] = clean(v, k)
    return out
  }
  return value
}

const onCollection: CollectionBeforeChangeHook = ({ data }) => clean(data) as typeof data
const onGlobal: GlobalBeforeChangeHook = ({ data }) => clean(data) as typeof data

/**
 * Every write to Payload (the staff rooms through the Local API, the raw panel, the public
 * endpoints) stores Persian the café's way (see `cleanFa`): one plugin instead of a rule in
 * each action, so nothing typed on a keyboard with «ۀ» or Arabic «ي/ك» ever reaches the site.
 */
export const persianText =
  () =>
  (config: Config): Config => ({
    ...config,
    collections: (config.collections ?? []).map((c) => ({
      ...c,
      hooks: { ...c.hooks, beforeChange: [onCollection, ...(c.hooks?.beforeChange ?? [])] },
    })),
    globals: (config.globals ?? []).map((g) => ({
      ...g,
      hooks: { ...g.hooks, beforeChange: [onGlobal, ...(g.hooks?.beforeChange ?? [])] },
    })),
  })
