'use client'

import { useEffect, useState } from 'react'
import { AwningButton, BrassButton, DialButton, SailButton, StampButton, TideButton } from './Buttons'
import { PillDock, TrayDock, WaveDock, WheelDock } from './Docks'
import { MenuStudy } from './Menus'
import { CapsuleNav, HorizonNav, PortholeNav, SailNav, SignNav } from './Navbars'
import { Phone } from './Phone'
import s from './lab.module.css'

type Study = { id: string; name: string; idea: string; current?: boolean }
type Section = { id: SectionId; title: string; line: string; studies: Study[] }
type SectionId = 'buttons' | 'header' | 'dock' | 'menu'

const SECTIONS: Section[] = [
  {
    id: 'buttons',
    title: 'دکمه‌ها',
    line: 'هر کدام را لمس کن، نگه دار و رها کن. هر دکمه یک بار روی کاغذ و یک بار روی سرمه‌ای آمده، همان‌طور که در سایت می‌نشیند.',
    studies: [
      { id: 'stamp', name: 'مهر', idea: 'مثل مهر لاستیکی روی منوی کاغذی: با فشار پایین می‌رود و یک حلقه‌ی جوهر جا می‌گذارد.' },
      { id: 'tide', name: 'جزر و مد', idea: 'آب دریای بوشهر داخل دکمه بالا می‌آید و نوشته، زیر آب، کرم‌رنگ می‌شود.' },
      { id: 'awning', name: 'سایبان', idea: 'سایبان راه‌راه جلوی کافه روی دکمه باز می‌شود و چراغ مغازه روشن می‌شود.' },
      { id: 'brass', name: 'پلاک برنجی', idea: 'پلاک حکاکی‌شده؛ برق فلز دنبال انگشتت می‌آید و با فشار فرو می‌رود.' },
      { id: 'sail', name: 'لنج', idea: 'برای دکمه‌هایی که جایی می‌برند: لنج کوچک با لمس راه می‌افتد و رد آب پشتش می‌ماند.' },
      { id: 'dial', name: 'شماره‌گیر', idea: 'دکمه‌ی گرد تلفن قرمز، برای ضبط صدا: صفحه‌ی شماره‌گیر زیر انگشت می‌چرخد و برمی‌گردد.' },
    ],
  },
  {
    id: 'header',
    title: 'نوار بالا',
    line: 'داخل هر گوشی اسکرول کن، پایین برو و دوباره بالا بیا. رفتار نوار موقع خواندن، به اندازه‌ی شکلش مهم است.',
    studies: [
      { id: 'capsule', name: 'کپسول', idea: 'همین که الان روی سایت است: کپسول سرمه‌ای با سایبان کوچک، موقع پایین رفتن کنار می‌رود.', current: true },
      { id: 'porthole', name: 'دریچه‌ی لنج', idea: 'موقع خواندن، کپسول جمع می‌شود و فقط یک دریچه‌ی برنجی کشتی می‌ماند که دریا تویش موج می‌زند.' },
      { id: 'sail', name: 'لنج', idea: 'بخش‌ها روی خود نوار؛ لنج کوچک روی لبه‌ی نوار به سمت بخشی که انتخاب می‌کنی پارو می‌زند.' },
      { id: 'sign', name: 'تابلوی آویزان', idea: 'تابلوی مغازه با دو طناب آویزان است و با سرعت اسکرول تاب می‌خورد.' },
      { id: 'horizon', name: 'افق', idea: 'نوار آرام و شفاف روی تصویر؛ خورشید روی خط افق جلو می‌رود و تا آخر صفحه غروب می‌کند.' },
    ],
  },
  {
    id: 'dock',
    title: 'نوار پایین',
    line: 'برای دست راست و یک انگشت، روی گوشی. روی بخش‌ها بزن تا ببینی انتخاب چطور جابه‌جا می‌شود.',
    studies: [
      { id: 'tray', name: 'سینی', idea: 'سینی سرمه‌ای؛ بخش انتخاب‌شده روی یک زیرلیوانی کرم بالا می‌نشیند و سینی دورش فرو می‌رود.' },
      { id: 'wave', name: 'موج', idea: 'لبه‌ی نوار خود دریاست؛ بخش انتخاب‌شده مثل بویه روی آب شناور می‌شود و حباب می‌دهد.' },
      { id: 'wheel', name: 'سکان', idea: 'فقط یک سکان کشتی زیر شست؛ می‌چرخانی‌اش و بخش‌ها دورش باز می‌شوند.' },
      { id: 'pill', name: 'کپسول شناور', idea: 'همان کپسول بالا، این بار پایین صفحه؛ یک قرص آبی زیر بخش انتخاب‌شده می‌لغزد.' },
    ],
  },
  {
    id: 'menu',
    title: 'فهرست',
    line: 'روی «فهرست» بزن، ببند و دوباره باز کن. ورود و خروج هر کدام را مقایسه کن.',
    studies: [
      { id: 'paper', name: 'برگه', idea: 'همین که الان روی سایت است: برگه‌ی کاغذ زیر قاب کبالتی چراغ‌های سقف کافه.', current: true },
      { id: 'awning', name: 'سایبان', idea: 'سایبان پایین می‌آید، ویترین روشن می‌شود و بخش‌ها مثل برچسب روی نخ تاب می‌خورند.' },
      { id: 'sea', name: 'دریا', idea: 'آب بالا می‌آید و صفحه را می‌پوشاند؛ بخش‌ها مثل بویه شناورند و لنجی از دور رد می‌شود.' },
      { id: 'notebook', name: 'دفترچه', idea: 'برگ دفترچه‌ی کافه ورق می‌خورد و بخش‌ها یکی‌یکی رویش نوشته می‌شوند.' },
    ],
  },
]

const KEY = 'abi-lab-picks'
type Picks = Partial<Record<SectionId, string>>

export function DesignLab() {
  const [picks, setPicks] = useState<Picks>({})
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Picks
      if (saved && typeof saved === 'object') setPicks(saved)
    } catch {}
  }, [])

  const choose = (section: SectionId, id: string) =>
    setPicks((p) => {
      const next = { ...p, [section]: p[section] === id ? undefined : id }
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch {}
      return next
    })

  const summary = SECTIONS.map((sec) => {
    const st = sec.studies.find((x) => x.id === picks[sec.id])
    return { sec, st }
  })
  const chosen = summary.filter((x) => x.st)
  const text = chosen.map((x) => `${x.sec.title}: ${x.st!.name}`).join(' • ')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }

  return (
    <div className={s.lab}>
      <header className={s.intro}>
        <div className="wrap">
          <p className={s.kicker}>فقط برای ما، پشت صحنه</p>
          <h1 className={`display ${s.title}`}>آزمایشگاه آبی</h1>
          <p className={s.lede}>
            هر بخش چند راه برای یک کار دارد. همه زنده‌اند: لمس کن، اسکرول کن، باز و بسته کن. هر کدام را که دلت را برد، «این یکی» را بزن؛ انتخاب‌ها همین‌جا می‌مانند.
          </p>
          <nav className={s.jump} aria-label="بخش‌های آزمایشگاه">
            {SECTIONS.map((sec) => (
              <a key={sec.id} href={`#${sec.id}`} className={s.jumpLink} data-picked={picks[sec.id] ? '' : undefined}>
                {sec.title}
                {picks[sec.id] && (
                  <span className={s.jumpTick}>
                    <span aria-hidden="true">✓</span>
                    <span className="sr-only">انتخاب شده</span>
                  </span>
                )}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {SECTIONS.map((sec) => (
        <section key={sec.id} id={sec.id} className={s.section} aria-labelledby={`${sec.id}-t`}>
          <div className="wrap">
            <h2 id={`${sec.id}-t`} className={`display ${s.sectionTitle}`}>
              {sec.title}
            </h2>
            <p className={s.sectionLine}>{sec.line}</p>
          </div>
          <div className={sec.id === 'buttons' ? `wrap ${s.grid}` : s.strip}>
            {sec.studies.map((st) => (
              <article key={st.id} className={s.card} data-picked={picks[sec.id] === st.id || undefined}>
                <div className={s.cardHead}>
                  <h3 className={`display ${s.cardName}`}>
                    {st.name}
                    {st.current && <span className={s.now}>الان روی سایت</span>}
                  </h3>
                  <p className={s.idea}>{st.idea}</p>
                </div>
                <Demo section={sec.id} id={st.id} name={st.name} />
                <button type="button" className={s.pick} aria-pressed={picks[sec.id] === st.id} onClick={() => choose(sec.id, st.id)}>
                  {picks[sec.id] === st.id ? 'انتخاب من ✓' : 'این یکی'}
                </button>
              </article>
            ))}
          </div>
        </section>
      ))}

      <aside className={s.tally} data-show={chosen.length > 0 || undefined} aria-live="polite">
        <span className={s.tallyText}>{chosen.length ? text : ''}</span>
        {chosen.length > 0 && (
          <button type="button" className={s.copy} onClick={copy}>
            {copied ? 'کپی شد' : 'کپی انتخاب‌ها'}
          </button>
        )}
      </aside>
    </div>
  )
}

function Demo({ section, id, name }: { section: SectionId; id: string; name: string }) {
  if (section === 'buttons') {
    if (id === 'dial')
      return (
        <div className={s.stage}>
          <div className={s.surface}>
            <DialButton label="ضبط صدا" />
          </div>
          <div className={`${s.surface} ${s.surfaceDark}`}>
            <DialButton label="ضبط صدا، روی سرمه‌ای" />
          </div>
        </div>
      )
    const B = { stamp: StampButton, tide: TideButton, awning: AwningButton, brass: BrassButton, sail: SailButton }[id as 'stamp']
    return (
      <div className={s.stage}>
        <div className={s.surface}>
          <B>منوی امروز</B>
        </div>
        <div className={`${s.surface} ${s.surfaceDark}`}>
          <B dark>صدایت را بگذار</B>
        </div>
      </div>
    )
  }
  if (section === 'header') {
    const H = { capsule: CapsuleNav, porthole: PortholeNav, sail: SailNav, sign: SignNav, horizon: HorizonNav }[id as 'capsule']
    return (
      <Phone label={`نوار بالا: ${name}`}>
        <H />
      </Phone>
    )
  }
  if (section === 'dock') {
    const D = { tray: TrayDock, wave: WaveDock, wheel: WheelDock, pill: PillDock }[id as 'tray']
    return (
      <Phone label={`نوار پایین: ${name}`} page="menu">
        <D />
      </Phone>
    )
  }
  return (
    <Phone label={`فهرست: ${name}`}>
      <MenuStudy style={id as 'paper'} />
    </Phone>
  )
}
