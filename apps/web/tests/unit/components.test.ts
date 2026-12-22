import { readdirSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'

/*
 * The component-first rule (docs/components.md): every element of the site is built once, in
 * src/ui/, and used everywhere. These checks fail when a second copy creeps back in: an icon pasted
 * as an <svg>, a hand-written button or field class, a dialog opened by hand, a local look-alike of
 * a shared component.
 *
 * The lists below are the known exceptions, each with its reason. They only shrink: a file leaves
 * its list once it moves onto the shared component (the last test fails while a listed file is
 * already clean, so the list never goes stale). Never add a file to make a check pass; use or
 * extend the component in src/ui/ instead.
 */

const SRC = path.resolve(__dirname, '../../src')

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name)
    return statSync(full).isDirectory() ? walk(full) : [full]
  })
}

const files = walk(SRC)
  .filter((f) => /\.(tsx?|css)$/.test(f))
  .map((f) => ({ rel: path.relative(SRC, f).split(path.sep).join('/'), text: readFileSync(f, 'utf8') }))
const code = files.filter((f) => f.rel.endsWith('.tsx') || f.rel.endsWith('.ts'))
const inUi = (rel: string) => rel.startsWith('ui/')

const ALLOWED = {
  /** a 24-unit icon drawn outside ui/Icon */
  inlineIcon: {},
  /** <dialog> opened with showModal() outside ui/Sheet */
  showModal: {},
  /** a radio group, radio, tab list or tab drawn by hand outside ui/ (Segmented, ChipRow, Swatches, ChoiceCards) */
  choiceRole: {},
  /** a local component that shares a name with one in ui/ */
  lookAlike: {},
} satisfies Record<string, Record<string, string>>


const CHOICE_ROLE = /(?<!\[)role=["'](?:radio|radiogroup|tab|tablist|toolbar)["']/

function offenders(test: (f: { rel: string; text: string }) => boolean, allowed: Record<string, string>) {
  return code.filter((f) => !inUi(f.rel) && !(f.rel in allowed) && test(f)).map((f) => f.rel)
}

describe('component-first: one of everything, in src/ui', () => {
  it('draws icons only through <Icon> (ui/Icon/glyphs.tsx)', () => {
    expect(offenders((f) => /<svg\b[^>]*viewBox="0 0 24 24"/.test(f.text), ALLOWED.inlineIcon)).toEqual([])
  })

  it('opens dialogs only through useDialog / <Sheet> (ui/Sheet)', () => {
    expect(offenders((f) => /\.showModal\(\)/.test(f.text) && !f.rel.startsWith('ui/Sheet/'), ALLOWED.showModal)).toEqual([])
  })

  it('writes the shared button, field, chip, notice and empty classes only inside their components', () => {
    const GLOBAL = new Set(['btn', 'pill', 'field', 'label', 'input', 'searchfield', 'check', 'notice', 'empty', 'empty__title', 'chip', 'toggle', 'kicker', 'eyebrow-chip'])
    const PREFIX = /^(btn|pill|field|input|check|chip|staff|kicker)-/
    const hand = (text: string) =>
      [...text.matchAll(/className=(?:"([^"]*)"|\{`([^`]*)`\}|\{'([^']*)'\})/g)].some((m) =>
        (m[1] ?? m[2] ?? m[3] ?? '')
          .replace(/\$\{[^}]*\}/g, ' ')
          .split(/\s+/)
          .some((c) => GLOBAL.has(c) || PREFIX.test(c)),
      )
    // the raw Payload panel's own classes are Payload's, not ours
    expect(offenders((f) => hand(f.text) && !f.rel.includes('/admin/'), {})).toEqual([])
  })

  it('draws its form controls only through ui/Field (Input, Textarea, Select, Checkbox, Radio, Slider)', () => {
    // a file picker and a hidden field have no look of their own; everything a person types in, ticks
    // or slides is the shared control (bare where its room draws it)
    const raw = (text: string) =>
      /<(textarea|select)\b/.test(text) ||
      [...text.matchAll(/<input\b/g)].some((m) => !/^[^]*?type="(file|hidden)"/.test(text.slice(m.index, text.indexOf('/>', m.index))))
    expect(offenders((f) => raw(f.text), {})).toEqual([])
  })

  it('draws every on/off switch with <Toggle> (ui/Toggle)', () => {
    expect(offenders((f) => /role=["']switch["']/.test(f.text), {})).toEqual([])
  })

  it('reads and writes Persian digits only through lib/persian (toLatinDigits, toFaDigits, faNum, faMoney)', () => {
    expect(code.filter((f) => !f.rel.startsWith('lib/') && /۰۱۲۳۴۵۶۷۸۹/.test(f.text)).map((f) => f.rel)).toEqual([])
  })

  it('presses only through ui: Button, Press or a choice component, never a raw <button>', () => {
    expect(offenders((f) => f.rel.endsWith('.tsx') && /<button\b/.test(f.text), {})).toEqual([])
  })

  it('opens every popup through ui: Sheet or Dialog, never a raw <dialog>', () => {
    expect(offenders((f) => f.rel.endsWith('.tsx') && /<dialog\b/.test(f.text.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, '')), {})).toEqual([])
  })

  it('draws every card face with ui/Card (night or paper), never the card background and edge by hand', () => {
    const face = /background:\s*var\(--c-item\);[^}]*?(box-shadow:\s*inset 0 0 0 1px var\(--c-item-edge\)|border:\s*1px solid var\(--c-item-edge\))/
    const paper = /background:\s*var\(--bg-raised\);[^}]*?border:\s*1\.5px solid var\(--rule\);|border:\s*1\.5px solid var\(--rule\);[^}]*?background:\s*var\(--bg-raised\);/
    expect(files.filter((f) => !f.rel.startsWith('ui/') && f.rel.endsWith('.module.css') && (face.test(f.text) || paper.test(f.text))).map((f) => f.rel)).toEqual([])
  })

  it('draws every one-of-several choice and tab list with ui (Segmented, ChipRow, Swatches, ChoiceCards, OptionRows, Toolbar)', () => {
    expect(offenders((f) => CHOICE_ROLE.test(f.text), ALLOWED.choiceRole)).toEqual([])
  })

  it('never builds a one-of-several choice from native radio inputs (one radio family: Chip, Segmented, Swatches, ChoiceCards, OptionRows)', () => {
    expect(code.filter((f) => /type=["']radio["']|<Radio\b/.test(f.text)).map((f) => f.rel)).toEqual([])
  })

  it('states the layer order first in every layered component sheet (else a sheet loaded before global.css puts the element base above it)', () => {
    expect(files.filter((f) => /@layer ui \{/.test(f.text) && !f.text.startsWith('@layer reset, ui;')).map((f) => f.rel)).toEqual([])
  })

  it('keeps no hand-made key family in a CSS module (the night tile is <Button surface="staff" tile>)', () => {
    expect(code.filter((f) => /\.cBtn\b/.test(f.text)).map((f) => f.rel)).toEqual([])
  })

  it('styles .btn, .pill and the field classes only in their own component', () => {
    // global stylesheets (not CSS modules, whose class names are their own) may restyle them in a
    // context, never define them; a room restyles them with `:global(.btn)` under its own class
    const css = files.filter((f) => f.rel.endsWith('.css') && !f.rel.endsWith('.module.css') && !inUi(f.rel))
    const base = /^\s*\.(btn|pill|field|input|searchfield|check|notice|empty|chip|toggle|staff-[a-z]+)(?![\w-])[^{]*\{/m
    expect(css.filter((f) => base.test(f.text.replace(/\/\*[\s\S]*?\*\//g, ''))).map((f) => f.rel)).toEqual([])
  })

  it('keeps no local look-alikes of the shared components', () => {
    // every name the library exports (ui/<Component>/index.ts), not only the folder names
    const shared = [
      ...new Set(
        files
          .filter((f) => /^ui\/[^/]+\/index\.ts$/.test(f.rel))
          .flatMap((f) => [...f.text.matchAll(/export \{([^}]*)\}/g)].flatMap((m) => m[1]!.split(',')))
          .map((n) => n.trim())
          .filter((n) => n && !n.startsWith('type ')),
      ),
    ]
    const local = new RegExp(`^(?:export )?(?:function|const) (${shared.join('|')})\\b`, 'm')
    expect(offenders((f) => local.test(f.text), ALLOWED.lookAlike)).toEqual([])
  })

  it('uses only classes its CSS modules still define (a class moved into a component leaves no dead reference)', () => {
    const missing: string[] = []
    for (const f of code.filter((c) => c.rel.endsWith('.tsx'))) {
      for (const [, name, from] of f.text.matchAll(/^import (\w+) from '([^']+\.module\.css)'/gm)) {
        const file = from.startsWith('@/') ? from.slice(2) : path.posix.join(path.posix.dirname(f.rel), from)
        const css = files.find((c) => c.rel === path.posix.normalize(file))?.text
        if (css === undefined) continue
        const defined = new Set([...css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/:global\([^)]*\)/g, '').matchAll(/\.([A-Za-z_][\w-]*)/g)].map((m) => m[1]))
        for (const [, key] of f.text.matchAll(new RegExp(`\\b${name}\\.([A-Za-z_]\\w*)`, 'g'))) {
          if (key !== 'module' && !defined.has(key)) missing.push(`${f.rel}: ${name}.${key}`)
        }
      }
    }
    expect([...new Set(missing)]).toEqual([])
  })

  it('keeps no styles nothing uses (a class every importer of its CSS module has stopped naming)', () => {
    const users = new Map<string, { name: string; text: string }[]>()
    for (const f of code) {
      for (const [, name, from] of f.text.matchAll(/^import (\w+) from '([^']+\.module\.css)'/gm)) {
        const file = path.posix.normalize(from.startsWith('@/') ? from.slice(2) : path.posix.join(path.posix.dirname(f.rel), from))
        users.set(file, [...(users.get(file) ?? []), { name: name!, text: f.text }])
      }
    }
    const unused: string[] = []
    for (const [file, by] of users) {
      const css = files.find((c) => c.rel === file)?.text
      if (css === undefined || by.some((u) => new RegExp(`\\b${u.name}\\[(?!['"])`).test(u.text))) continue
      const bare = css
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/:global\([^)]*\)/g, '')
        .replace(/url\([^)]*\)/g, '')
        .replace(/"[^"]*"|'[^']*'/g, '')
      const used = new Set(by.flatMap((u) => [...u.text.matchAll(new RegExp(`\\b${u.name}(?:\\.([A-Za-z_]\\w*)|\\[['"]([\\w-]+)['"]\\])`, 'g'))].map((m) => m[1] ?? m[2])))
      for (const [, cls] of bare.matchAll(/(?<![\w-])\.([A-Za-z_][\w-]*)/g)) if (!used.has(cls)) unused.push(`${file}: .${cls}`)
    }
    expect([...new Set(unused)]).toEqual([])
  })

  it('has no stale exceptions', () => {
    const still = (rel: string, test: (t: string) => boolean) => test(files.find((f) => f.rel === rel)?.text ?? '')
    const stale = [
      ...Object.keys(ALLOWED.inlineIcon).filter((r) => !still(r, (t) => /viewBox="0 0 24 24"/.test(t))),
      ...Object.keys(ALLOWED.showModal).filter((r) => !still(r, (t) => /\.showModal\(\)/.test(t))),
      ...Object.keys(ALLOWED.choiceRole).filter((r) => !still(r, (t) => CHOICE_ROLE.test(t))),
      ...Object.keys(ALLOWED.lookAlike).filter((r) => !still(r, (t) => /^(?:export )?(?:function|const) [A-Z]\w*\b/m.test(t))),
    ]
    expect(stale).toEqual([])
  })
})
