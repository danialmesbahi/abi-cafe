import type { Field } from 'payload'
import { allowField } from '@/modules/identity/access'
import type { KeyName } from '@/modules/identity/keys'

/**
 * Give every data field of a collection its own keys, recursively (tabs, rows, groups, arrays).
 * `keysFor(name)` returns the keys allowed to change a field; anything it leaves out gets `fallback`.
 * Containers (arrays, groups) are writable by the union of their children's keys, so a cashier
 * can change a variant's price without being able to rename it.
 */
export function guardFields(fields: Field[], keysFor: (name: string) => KeyName[] | undefined, fallback: KeyName[]): Field[] {
  const childKeys = (f: Field): KeyName[] => {
    const own = 'name' in f && f.name ? keysFor(f.name) ?? fallback : []
    const kids: Field[] = 'fields' in f && Array.isArray(f.fields) ? f.fields : f.type === 'tabs' ? f.tabs.flatMap((t) => t.fields) : []
    return [...new Set([...own, ...kids.flatMap(childKeys)])]
  }
  return fields.map((f): Field => {
    if (f.type === 'tabs') return { ...f, tabs: f.tabs.map((t) => ({ ...t, fields: guardFields(t.fields, keysFor, fallback) })) }
    const nested = 'fields' in f && Array.isArray(f.fields) ? { fields: guardFields(f.fields, keysFor, fallback) } : {}
    if (!('name' in f) || !f.name || f.type === 'ui') return { ...f, ...nested } as Field
    const keys = 'fields' in f && Array.isArray(f.fields) ? childKeys(f) : keysFor(f.name) ?? fallback
    return {
      ...f,
      ...nested,
      access: { ...(f.access ?? {}), create: allowField(...fallback), update: allowField(...keys) },
    } as Field
  })
}
