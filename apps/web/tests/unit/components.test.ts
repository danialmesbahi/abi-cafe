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

/** areas being redesigned on their own branch (the guest card and /counter/me); they move onto
 * the shared components when that work lands */
const REDESIGN: RegExp[] = []
const inRedesign = (rel: string) => REDESIGN.some((r) => r.test(rel))

const ALLOWED = {
  /** a 24-unit icon drawn outside ui/Icon */
  inlineIcon: {
    // the counter's room marks: each room's own engraved glyph on its key (a family of its own, drawn for the keys)
    'modules/counter/components/KeyArt.tsx': 'room marks on the keys',
  },
  /** <dialog> opened with showModal() outside ui/Sheet */
  showModal: {
    'modules/tables/TableBell.tsx': 'the bell sheet keeps its own lift and drop',
    'modules/voices/components/PhotoView.tsx': 'the photo grows out of its thumbnail',
    'modules/menu/components/DieCard.tsx': 'the die rolls before the card opens',
    'modules/menu/components/ItemSheet.tsx': 'the sheet rises from the tapped card',
    'modules/menu/components/Tray.tsx': 'the tray slides from the dock',
    'modules/music/components/Gramophone.tsx': 'the record crate opens with the arm',
    'modules/counter/components/Rail.tsx': 'the rooms sheet grows from its key',
  },
  /** a local component that shares a name with one in ui/ */
  lookAlike: {
    'modules/counter/rooms/settings/SignboardRoom.tsx': 'Field: lights up its line on the signboard preview',
  },
} satisfies Record<string, Record<string, string>>

/** class names read from a CSS module that never defined them, from before this check (they render
 * no class; delete the reference or give it its rule) */
const DEAD_BEFORE = new Set([
  'modules/tables/TableBell.tsx:sheet',
  'modules/engine/components/WatchDeck.tsx:now',
  'modules/counter/rooms/tasks/Leaderboard.tsx:rankingSheet',
  'modules/counter/rooms/voices/Back.tsx:panel',
  'modules/counter/rooms/shifts/MySchedule.tsx:pad',
  'modules/counter/rooms/surveys/Composer.tsx:card',
  'modules/counter/rooms/surveys/Composer.tsx:cardInner',
  'modules/counter/rooms/surveys/Composer.tsx:qNum',
  'modules/counter/rooms/reports/Stats.tsx:stepLabel',
  'modules/counter/rooms/games/TicketBooth.tsx:machineText',
  'modules/members/components/ProfileParts.tsx:soon',
  'ui/HeroLinks/HeroLinks.tsx:solid',
  'app/(site)/[locale]/journal/[slug]/page.tsx:body',
])

function offenders(test: (f: { rel: string; text: string }) => boolean, allowed: Record<string, string>) {
  return code.filter((f) => !inUi(f.rel) && !inRedesign(f.rel) && !(f.rel in allowed) && test(f)).map((f) => f.rel)
}

describe('component-first: one of everything, in src/ui', () => {
  it('draws icons only through <Icon> (ui/Icon/glyphs.tsx)', () => {
    expect(offenders((f) => /<svg\b[^>]*viewBox="0 0 24 24"/.test(f.text), ALLOWED.inlineIcon)).toEqual([])
  })

  it('opens dialogs only through useDialog / <Sheet> (ui/Sheet)', () => {
    expect(offenders((f) => /\.showModal\(\)/.test(f.text) && !f.rel.startsWith('ui/Sheet/'), ALLOWED.showModal)).toEqual([])
  })

  it('writes the shared button, field and notice classes only inside their components', () => {
    const GLOBAL = new Set(['btn', 'pill', 'field', 'label', 'input', 'searchfield', 'check', 'notice'])
    const PREFIX = /^(btn|pill|field|input|staff)-/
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

  it('styles .btn, .pill and the field classes only in their own component', () => {
    // global stylesheets (not CSS modules, whose class names are their own) may restyle them in a
    // context, never define them; a room restyles them with `:global(.btn)` under its own class
    const css = files.filter((f) => f.rel.endsWith('.css') && !f.rel.endsWith('.module.css') && !inUi(f.rel))
    const base = /^\s*\.(btn|pill|field|input|searchfield|check|notice|staff-[a-z]+)(?![\w-])[^{]*\{/m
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
    for (const f of code.filter((c) => c.rel.endsWith('.tsx') && !inRedesign(c.rel))) {
      for (const [, name, from] of f.text.matchAll(/^import (\w+) from '([^']+\.module\.css)'/gm)) {
        const file = from.startsWith('@/') ? from.slice(2) : path.posix.join(path.posix.dirname(f.rel), from)
        const css = files.find((c) => c.rel === path.posix.normalize(file))?.text
        if (css === undefined) continue
        const defined = new Set([...css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/:global\([^)]*\)/g, '').matchAll(/\.([A-Za-z_][\w-]*)/g)].map((m) => m[1]))
        for (const [, key] of f.text.matchAll(new RegExp(`\\b${name}\\.([A-Za-z_]\\w*)`, 'g'))) {
          if (key !== 'module' && !defined.has(key) && !DEAD_BEFORE.has(`${f.rel}:${key}`)) missing.push(`${f.rel}: ${name}.${key}`)
        }
      }
    }
    expect([...new Set(missing)]).toEqual([])
  })

  it('has no stale exceptions', () => {
    const still = (rel: string, test: (t: string) => boolean) => test(files.find((f) => f.rel === rel)?.text ?? '')
    const stale = [
      ...Object.keys(ALLOWED.inlineIcon).filter((r) => !still(r, (t) => /viewBox="0 0 24 24"/.test(t))),
      ...Object.keys(ALLOWED.showModal).filter((r) => !still(r, (t) => /\.showModal\(\)/.test(t))),
      ...Object.keys(ALLOWED.lookAlike).filter((r) => !still(r, (t) => /^(?:export )?(?:function|const) [A-Z]\w*\b/m.test(t))),
    ]
    expect(stale).toEqual([])
  })
})
