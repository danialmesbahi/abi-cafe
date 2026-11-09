/**
 * «شب»: the public site's dark theme. Pages are cached, so the server cannot know a visitor's
 * choice: `data-mode` goes on <html> from a small script in the <head>, before anything paints.
 * A guest with a card keeps the choice on their account; this browser's copy (localStorage) is
 * what the script reads.
 */
export const MODE_KEY = 'abi-mode'
export const MODE_CHOICES = ['system', 'light', 'dark'] as const
export type ModeChoice = (typeof MODE_CHOICES)[number]

/** the phone's bars: --paper and --night */
export const MODE_BAR = { light: '#f8fafc', dark: '#05070c' } as const

export const MODE_SCRIPT = `(function(){var c;try{c=localStorage.getItem('${MODE_KEY}')}catch(e){}var d=c==='dark'||(c!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.setAttribute('data-mode',d?'dark':'light')})()`

/** The harbour is always at night in the dark theme, from the first paint. */
export const HERO_NIGHT_SCRIPT = `document.documentElement.getAttribute('data-mode')==='dark'&&document.currentScript.parentElement.setAttribute('data-daypart','night')`

export const isDarkNow = () => typeof document !== 'undefined' && document.documentElement.dataset.mode === 'dark'

export const readChoice = (): ModeChoice => {
  try {
    const c = localStorage.getItem(MODE_KEY)
    return c === 'light' || c === 'dark' ? c : 'system'
  } catch {
    return 'system'
  }
}

const resolve = (c: ModeChoice) => (c === 'dark' || (c === 'system' && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light')

/** Puts the page in the mode the choice means, and the phone's bars with it. */
export function applyMode(choice: ModeChoice = readChoice()) {
  const mode = resolve(choice)
  const root = document.documentElement
  if (root.dataset.mode !== mode) {
    root.dataset.mode = mode
    window.dispatchEvent(new Event('abi-mode'))
  }
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', MODE_BAR[mode]))
}

/** Keeps the choice in this browser and shows it. 'system' is simply no choice at all. */
export function setChoice(choice: ModeChoice) {
  try {
    if (choice === 'system') localStorage.removeItem(MODE_KEY)
    else localStorage.setItem(MODE_KEY, choice)
  } catch {}
  applyMode(choice)
}
