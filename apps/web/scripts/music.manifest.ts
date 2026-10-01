/**
 * Cafe Abi's own songs, in the order they sit in the gramophone's crate.
 * `file` is the name of the audio file in the folder given to `npm run music:import`;
 * `sleeve` is a drawing in public/brand/sleeves/<sleeve>.webp.
 * Titles come from the files' own tags. Editors can change everything later in the admin.
 */
export const MUSIC: { file: string; title: string; sleeve: string; tone: 'sky' | 'cream' | 'navy' | 'red' | 'palm' | 'sand' }[] = [
  { file: 'آبی فقط یک رنگ نیست.mp3', title: 'آبی فقط یک رنگ نیست', sleeve: 'abi-not-just-a-color', tone: 'sky' },
  { file: 'در آبی.mp3', title: 'در آبی', sleeve: 'dar-abi', tone: 'cream' },
  { file: 'ساعت آبیه.mp3', title: 'ساعت آبیه', sleeve: 'saat-abi', tone: 'navy' },
  { file: 'آبی در رنگ.mp3', title: 'آبی در رنگ', sleeve: 'abi-dar-rang', tone: 'sand' },
  { file: 'آبی هنوز روشن است.mp3', title: 'آبی هنوز روشن است', sleeve: 'abi-hanooz-roshan', tone: 'red' },
  { file: 'شَب هَنوز آبیه.mp3', title: 'شب هنوز آبیه', sleeve: 'shab-hanooz-abi', tone: 'navy' },
  { file: 'Baba-Karam-e Tehran.mp3', title: 'باباکرمِ تهران', sleeve: 'baba-karam', tone: 'red' },
  { file: 'آبی فقط یک رنگ نیست (2).mp3', title: 'آبی فقط یک رنگ نیست (نسخهٔ دوم)', sleeve: 'abi-not-just-a-color-2', tone: 'palm' },
]
