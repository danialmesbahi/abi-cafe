import type { Metadata } from 'next'
import { og } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'حریم خصوصی و شرایط صداها',
  description: 'کافه آبی با صداها، پاسخ‌ها و آمار بازدید چه می‌کند.',
  alternates: { canonical: '/privacy' },
  openGraph: og('/privacy'),
}

/**
 * Plain-language policy. NOTE FOR THE CAFÉ: this text describes exactly what the
 * software does. Have it reviewed before launch; editable here in code by design so
 * changes are deliberate and versioned.
 */
export default function PrivacyPage() {
  const h2 = { fontFamily: 'var(--font-display)', fontSize: 'var(--step-3)', marginBlockStart: 'var(--s4)' } as const
  return (
    <article className="wrap" style={{ maxWidth: '40rem', paddingBlock: 'var(--s3) var(--s6)', display: 'grid', gap: 'var(--s2)', fontFamily: 'var(--font-serif)', lineHeight: 2.1 }}>
      <p className="kicker">به زبان ساده</p>
      <h1 className="display" style={{ fontSize: 'var(--step-5)' }}>
        حریم خصوصی
      </h1>

      <h2 id="voices" style={h2}>
        صداهایی که می‌فرستید
      </h2>
      <p>صدایی که روی «تلفن قرمز» ضبط یا بارگذاری می‌کنید، برای کافه آبی فرستاده و در فضای ذخیره‌سازی امن کافه نگهداری می‌شود.</p>
      <p>هیچ صدایی خودکار منتشر نمی‌شود. اول آدم‌های کافه آن را می‌شنوند. صدایی در سایت منتشر می‌شود که هم شما اجازه انتشارش را داده باشید و هم کافه تأییدش کند. اگر اجازه انتشار ندهید، صدا فقط برای کافه می‌ماند.</p>
      <p>صدای منتشرشده با عنوان و نامی که خودتان نوشته‌اید (یا بی‌نام) نمایش داده می‌شود. صداهایی که توهین‌آمیز، تبلیغاتی یا حاوی اطلاعات شخصی دیگران باشند منتشر نمی‌شوند.</p>
      <p>اگر خواستید صدایتان حذف یا از سایت برداشته شود، از طریق اینستاگرام کافه یا حضوری به ما بگویید.</p>

      <h2 style={h2}>پاسخ‌های نظرسنجی</h2>
      <p>پاسخ‌ها بی‌نام ذخیره می‌شوند. از آن‌ها فقط برای بهتر کردن کافه استفاده می‌کنیم.</p>

      <h2 style={h2}>آمار بازدید</h2>
      <p>برای فهمیدن اینکه کدام بخش منو بیشتر دیده می‌شود یا چند نفر با کد QR وارد شده‌اند، آمار ساده‌ای روی سرور خود کافه ثبت می‌کنیم: نام رویداد، صفحه و یک شناسه تصادفی که با بستن زبانه از بین می‌رود.</p>
      <p>از کوکی ردیابی، ابزارهای تبلیغاتی یا سرویس‌های آماری بیرونی استفاده نمی‌کنیم. نشانی IP شما ذخیره نمی‌شود؛ فقط یک اثر یک‌طرفه و روزانه از آن برای جلوگیری از سوءاستفاده نگه داشته می‌شود. اگر مرورگرتان «Do Not Track» یا «Global Privacy Control» را روشن کرده باشد، هیچ آماری ثبت نمی‌شود.</p>
      <p>رویدادهای آماری بعد از مدتی (به‌طور پیش‌فرض ۱۸۰ روز) خودکار پاک می‌شوند.</p>
    </article>
  )
}
