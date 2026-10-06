import type { VoiceTheme } from '@abi/contracts/constants'

/**
 * Words that help a guest on the red phone: a placeholder for the letter's title that suits
 * what they talk about, and a few sparks for whoever has lifted the handset and does not know
 * how to begin. Plain module: the recorder and the tests read it.
 */
export interface ThemeWords {
  /** One line under the choice: what this kind of tape holds. */
  about: string
  titleHint: string
  sparks: string[]
}

export const THEME_WORDS: Record<VoiceTheme, ThemeWords> = {
  memory: {
    about: 'روزی که هنوز یادت مانده',
    titleHint: 'مثلاً اولین قهوه، کنار پنجره',
    sparks: ['اولین باری که آمدی یادت هست؟ کنار کدام میز نشستی؟', 'یک عصر در آبی که هنوز در ذهنت مانده.', 'با چه کسی آمده بودی و از چه حرف زدید؟'],
  },
  letter: {
    about: 'حرفی که می‌خواهی به آبی بزنی',
    titleHint: 'مثلاً آبی عزیز',
    sparks: ['اگر آبی یک دوست بود، به او چه می‌گفتی؟', 'از چیزی تشکر کن که کسی ندیده.', 'نامه‌ای برای آدمی که سال بعد اینجا می‌نشیند.'],
  },
  story: {
    about: 'قصه‌ای که شنیده‌ای یا ساخته‌ای',
    titleHint: 'مثلاً نهنگی که شب‌ها بیدار است',
    sparks: ['قصه‌ای که مادربزرگت تعریف می‌کرد.', 'قصه‌ی آن تلفن قرمز: اگر زنگ بخورد، چه کسی پشت خط است؟', 'قصه‌ای از دریا و بندر بوشهر.'],
  },
  feeling: {
    about: 'حالی که همین حالا داری',
    titleHint: 'مثلاً آرامش بعد از باران',
    sparks: ['همین حالا چه حسی داری؟ بی‌مقدمه بگو.', 'آبی برایت چه رنگی دارد، چه صدایی، چه بویی؟', 'حسی که فقط اینجا سراغت می‌آید.'],
  },
  experience: {
    about: 'از ساعتی که این‌جا گذراندی',
    titleHint: 'مثلاً کرک ساعت پنج',
    sparks: ['امروز چه نوشیدی و چطور بود؟', 'از آدم‌های پشت پیشخوان بگو.', 'چه چیزی امروز حالت را بهتر کرد؟'],
  },
  feedback: {
    about: 'چیزی که آبی را بهتر می‌کند',
    titleHint: 'مثلاً کاش موسیقی کمی آرام‌تر بود',
    sparks: ['اگر یک چیز را در آبی عوض می‌کردی، چه بود؟', 'یک نوشیدنی یا کیک که دلت می‌خواهد اینجا باشد.', 'چه چیزی نباید هیچ‌وقت عوض شود؟'],
  },
}

/** Every spark, shuffled once by the order of the themes: for before you have said what it is about. */
export const ALL_SPARKS = (Object.keys(THEME_WORDS) as VoiceTheme[])
  .flatMap((t, i) => THEME_WORDS[t].sparks.map((s, k) => ({ s, o: (k * 7 + i * 3) % 18 })))
  .sort((a, b) => a.o - b.o)
  .map((x) => x.s)
