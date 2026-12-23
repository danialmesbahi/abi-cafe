import Image from 'next/image'
import Link from 'next/link'
import { Emblem } from '@/ui/Emblem'
import { Button } from '@/ui/Button'
import { Fact, Facts } from '@/ui/Facts'
import { DIET_TAGS, type DietTag } from '../constants'
import { strengthWord, sweetnessWord } from '../optionLook'
import { itemPath, priceLine, servedLine } from '../itemPage'
import type { MenuCategoryVM, MenuItemVM } from '../queries'
import { ITEM_ART } from './itemArt'
import s from './itemPage.module.css'

const TAG_LABEL = Object.fromEntries(DIET_TAGS.map((t) => [t.value, t.label])) as Record<DietTag, string>

/**
 * «شناسنامه آیتم» as a page of its own (/menu/<slug>): the same cloth, drawing and paper as the
 * item's sheet, for a guest who arrives from a search for «چای کرک» or «املت خرما». It says in plain
 * words what it is, what is in it, its price, when and where it is served, then hands over to the
 * menu (?item= opens the real sheet, with its choices and the tray) and to its shelf-mates.
 */
export function ItemPage({ item, category, showPrices, place }: { item: MenuItemVM; category: MenuCategoryVM; showPrices: boolean; place: string }) {
  const price = priceLine(item, showPrices)
  const served = servedLine(category)
  const priced = showPrices ? item.variants.filter((v) => v.price) : []
  const facts = [
    ...item.tags.map((t) => TAG_LABEL[t]).filter(Boolean),
    ...(item.strength !== null ? [`قدرت: ${strengthWord(item.strength)}`] : []),
    ...(item.sweetness !== null ? [`شیرینی: ${sweetnessWord(item.sweetness)}`] : []),
  ]
  const mates = category.items.filter((i) => i.slug !== item.slug).slice(0, 8)

  return (
    <div className={`wrap ${s.page}`} data-ink={category.ink}>
      <nav className={s.crumbs} aria-label="مسیر">
        <Link href="/menu">منو</Link>
        <span aria-hidden="true">•</span>
        <Link href={`/menu#${category.slug}`}>{category.title}</Link>
      </nav>

      <div className={s.cloth}>
        <div className={s.art} data-tide-on="ink">
          {item.image ? (
            <Image src={item.image.src} alt={item.image.alt || item.title} width={360} height={360} priority sizes="(min-width: 760px) 360px, 72vw" />
          ) : (
            <span className={s.emblem}>
              <Emblem name={category.emblem} size={110} />
            </span>
          )}
        </div>
      </div>

      <article className={s.paper}>
        <header className={s.head}>
          <h1 className={s.title}>{item.title}</h1>
          {item.latinName && <p className={`latin ${s.latin}`}>{item.latinName}</p>}
          {price && <p className={s.price}>{price}</p>}
          {item.status === 'soldOut' && <p className={s.out}>فعلاً تمام شده</p>}
        </header>

        {item.description && <p className={s.desc}>{item.description}</p>}

        {facts.length > 0 && (
          <Facts label="ویژگی‌ها">
            {facts.map((f) => (
              <Fact key={f}>{f}</Fact>
            ))}
          </Facts>
        )}

        {item.ingredients.length > 0 && (
          <section className={s.part} aria-labelledby="ing-title">
            <h2 id="ing-title">ترکیبات</h2>
            <Facts>
              {item.ingredients.map((g) => (
                <Fact key={g}>{g}</Fact>
              ))}
            </Facts>
          </section>
        )}

        {priced.length > 1 && (
          <section className={s.part} aria-labelledby="sizes-title">
            <h2 id="sizes-title">اندازه‌ها</h2>
            <dl className={s.sizes}>
              {priced.map((v) => (
                <div key={v.label}>
                  <dt>{v.label}</dt>
                  <dd className="num">{priceLine({ ...item, price: v.price, variants: [] }, true)}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* the answer an assistant can quote whole: what, where, when */}
        <p className={s.where}>
          {item.title} را در <Link href="/about">کافه آبی</Link>، {place}، می‌توانی بخوری{served ? `؛ ${served}` : ''}.
        </p>

        <div className={s.actions}>
          <Button href={`/menu?item=${encodeURIComponent(item.slug)}`} variant="blue" size="big">
            دیدن در منو و انتخاب
          </Button>
          <Button href="/menu" variant="ghost">
            همه منو
          </Button>
        </div>

        {mates.length > 0 && (
          <section className={s.part} aria-labelledby="mates-title">
            <h2 id="mates-title">از همین قفسه: {category.title}</h2>
            <ul className={s.mates}>
              {mates.map((m) => (
                <li key={m.slug}>
                  <Link href={itemPath(m.slug)} className={s.mate}>
                    <span className={s.mateArt} data-tide-on="ink">
                      {m.image ? <Image src={m.image.src} alt="" {...ITEM_ART} /> : <Emblem name={category.emblem} size={40} />}
                    </span>
                    <span className={s.mateName}>{m.title}</span>
                    {priceLine(m, showPrices) && <small className="num">{priceLine(m, showPrices)}</small>}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  )
}
