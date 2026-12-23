/**
 * The café's own menu as it stands on its Restivo page (restivo.ir/menu/abicafe, read 2026-10-29):
 * every item, its line, its price in tomans. `importRealMenu` (realMenu.ts) writes it onto the site.
 *
 * Shaped for this site, not copied row for row: a coffee's two bean lines (۱۰۰ عربیکا،
 * ۳۰/۷۰ روبوستا) are one item with two versions, each at its own price; the syrup row is the
 * «سیروپ» shelf; the empty «میان‌وعده» and «نودل» are left out. Where Restivo itself is unclear
 * the value is left empty for the manager (see the notes beside it), never guessed.
 */
import type { DietTag, Emblem, Ingredient, Ink, Meal } from './constants'

export type RealItem = {
  slug: string
  title: string
  latin?: string
  description?: string
  /** whole tomans; null = not shown until the manager sets it */
  price: number | null
  /** [label, price]; the first is the guest's default and costs the item's own price (null) */
  variants?: [string, number | null][]
  /** only for an item the site does not have yet; an existing one keeps the manager's */
  tags?: DietTag[]
}

export type RealCategory = {
  slug: string
  title: string
  /** the rest only when the category is new: an existing one keeps the manager's look and place */
  intro?: string
  emblem: Emblem
  ink: Ink
  order: number
  meal?: Meal
  servedFrom?: string
  servedTo?: string
  /** how this bar serves its drinks: a new item without «hot» or «cold» of its own gets it (the whale asks hot or cold) */
  temp?: 'hot' | 'cold'
  items: RealItem[]
}

const ARABICA = '۱۰۰ عربیکا'
const ROBUSTA = '۳۰/۷۰ روبوستا'
/** The two bean lines, arabica first at the item's own price (empty: it follows the item's). */
const lines = (arabica: number, robusta: number): Pick<RealItem, 'price' | 'variants'> => ({ price: arabica, variants: [[ARABICA, null], [ROBUSTA, robusta]] })
const TEA_ON_US = 'چای مهمان آبی هستی.'
/** The kitchen's dinner (Dani, 2026-10-29); Restivo gives no hours, so 19:00 until the café closes at 23:00 until the manager sets them. */
const DINNER = { meal: 'dinner', servedFrom: '19:00', servedTo: '23:00' } as const

export const REAL_MENU: RealCategory[] = [
  {
    slug: 'breakfast',
    title: 'صبحانه',
    intro: 'هر صبح از ساعت ۸ تا ۱۳.',
    emblem: 'pan',
    ink: 'saffron',
    order: 5,
    meal: 'breakfast',
    servedFrom: '08:00',
    servedTo: '13:00',
    items: [
      { slug: 'fried-eggs', title: 'نیمرو', latin: 'Fried Eggs', description: `تخم‌مرغ، دورچین. ${TEA_ON_US}`, price: 180000, tags: ['hot', 'egg', 'vegetarian'] },
      { slug: 'tomato-omelette', title: 'املت سنتی', latin: 'Persian Omelette', description: `رب گوجه‌فرنگی، پیاز، تخم‌مرغ، اورگانو، دورچین. ${TEA_ON_US}`, price: 330000, tags: ['hot', 'egg', 'vegetarian'] },
      { slug: 'potato-omelette', title: 'املت سیب‌زمینی', latin: 'Potato Omelette', description: `سیب‌زمینی نگینی سرخ‌شده، تخم‌مرغ، دورچین. ${TEA_ON_US}`, price: 345000, tags: ['hot', 'egg', 'vegetarian'] },
      { slug: 'lentil-soup', title: 'عدسی', latin: 'Lentil Stew', description: 'عدسی، نان، دورچین.', price: 190000, tags: ['hot', 'vegan', 'gluten'] },
      { slug: 'bean-stew', title: 'لوبیا', latin: 'Bean Stew', description: 'لوبیا، نان، دورچین.', price: 190000, tags: ['hot', 'vegan', 'gluten'] },
      { slug: 'vegetable-omelette', title: 'املت سبزیجات', latin: 'Vegetable Omelette', description: `تخم‌مرغ، فلفل‌دلمه، ذرت، هویج، نخودفرنگی، پیاز، دورچین. ${TEA_ON_US}`, price: 320000, tags: ['hot', 'egg', 'vegetarian'] },
      { slug: 'iranian-tray', title: 'سینی ایرانی', latin: 'Iranian Breakfast Tray', description: `نیمرو، پنیر، خیار، گوجه، گردو، کره، هندونه، دورچین. ${TEA_ON_US}`, price: 540000, tags: ['dairy', 'nuts', 'egg', 'vegetarian'] },
      { slug: 'shapouri-omelette', title: 'املت شاپوری', latin: 'Shapouri Omelette', description: `لوبیای پخته در سس گوجه با املت سنتی، دورچین. ${TEA_ON_US}`, price: 345000, tags: ['hot', 'egg', 'vegetarian'] },
      { slug: 'denver-omelette', title: 'املت دِنوِر', latin: 'Denver Omelette', description: `ژامبون، تخم‌مرغ، فلفل‌دلمه، قارچ، ذرت، دورچین. ${TEA_ON_US}`, price: 430000, tags: ['hot', 'egg'] },
      { slug: 'olive-mushroom-omelette', title: 'املت زیتون و قارچ', latin: 'Olive & Mushroom Omelette', description: `زیتون، قارچ، تخم‌مرغ، پنیر فتا، دورچین. ${TEA_ON_US}`, price: 360000, tags: ['hot', 'dairy', 'egg', 'vegetarian'] },
      { slug: 'toasted-cheese-omelette', title: 'املت پنیر برشته', latin: 'Toasted Cheese Omelette', description: `شوید خشک، تخم‌مرغ، پنیر فتا، کره، دورچین. ${TEA_ON_US}`, price: 390000, tags: ['hot', 'dairy', 'egg', 'vegetarian'] },
      { slug: 'smoked-ham-omelette', title: 'املت ژامبون دودی', latin: 'Smoked Ham Omelette', description: `بیکن، تخم‌مرغ، دورچین. ${TEA_ON_US}`, price: 385000, tags: ['hot', 'egg'] },
      { slug: 'date-omelette', title: 'املت خرما', latin: 'Date Omelette', description: `خرمای پیارم، تخم‌مرغ، گردو، دارچین، دورچین. ${TEA_ON_US}`, price: 330000, tags: ['hot', 'nuts', 'local', 'egg', 'vegetarian'] },
      { slug: 'bushehri-tray', title: 'سینی بوشهری', latin: 'Bushehri Breakfast Tray', description: `آش بوشهری، حلوا، کماچ، خرما ارده، پنیر، خیار، دورچین. ${TEA_ON_US}`, price: 590000, tags: ['local', 'dairy', 'gluten', 'vegetarian'] },
      { slug: 'english-tray', title: 'سینی انگلیسی', latin: 'English Breakfast Tray', description: `ژامبون دودی، سوسیس، تخم‌مرغ، لوبیا، قارچ، دورچین. ${TEA_ON_US}`, price: 640000, tags: ['hot', 'egg'] },
      { slug: 'spinach-omelette', title: 'املت اسفناج و پنیر (نرگسی)', latin: 'Spinach & Cheese Omelette', description: `اسفناج، تخم‌مرغ، پنیر فتا، پیازچه و سیر، دورچین. ${TEA_ON_US}`, price: 390000, tags: ['hot', 'dairy', 'egg', 'vegetarian'] },
    ],
  },
  {
    slug: 'hot-coffee',
    temp: 'hot',
    title: 'بار گرم بر پایه قهوه',
    emblem: 'cup',
    ink: 'ink',
    order: 10,
    items: [
      // Restivo: a double and a single of the 30/70; the arabica comes one way
      { slug: 'espresso', title: 'اسپرسو', price: 245000, variants: [[ARABICA, null], [`${ROBUSTA}، دبل`, 160000], [`${ROBUSTA}، سینگل`, 150000]] },
      { slug: 'americano', title: 'آمریکانو', ...lines(260000, 195000) },
      { slug: 'latte', title: 'لته کلاسیک', ...lines(300000, 250000) },
      { slug: 'cappuccino', title: 'کاپوچینو کلاسیک', ...lines(300000, 250000) },
      { slug: 'cortado', title: 'کورتادو', ...lines(270000, 270000) },
      { slug: 'mocha', title: 'موکا', ...lines(330000, 280000) },
      { slug: 'matcha-latte', title: 'لته ماچا', latin: 'Matcha Latte', price: 300000, tags: ['hot', 'dairy'] },
      { slug: 'matcha', title: 'چای ماچا', latin: 'Matcha', price: 225000, tags: ['hot'] },
      { slug: 'spirulina-latte', title: 'لته اسپرولینا', latin: 'Spirulina Latte', price: 400000, tags: ['hot', 'dairy', 'caffeine-free'] },
    ],
  },
  {
    slug: 'cold-coffee',
    temp: 'cold',
    title: 'بار سرد بر پایه قهوه',
    emblem: 'iced',
    ink: 'tile',
    order: 20,
    items: [
      { slug: 'iced-americano', title: 'آیس آمریکانو', price: 270000, variants: [[ARABICA, null], [ROBUSTA, 200000], [`سودا، ${ARABICA}`, 290000], [`سودا، ${ROBUSTA}`, 250000]] },
      { slug: 'iced-latte', title: 'آیس لته', ...lines(300000, 250000) },
      { slug: 'affogato', title: 'آفوگاتو', ...lines(320000, 270000) },
      { slug: 'iced-mocha', title: 'آیس موکا', ...lines(330000, 280000) },
      // Restivo lists «آیس رومانو» twice (270/240 and 330/300); the first pair until the manager says
      { slug: 'iced-romano', title: 'آیس رومانو', latin: 'Iced Romano', ...lines(270000, 240000), tags: ['cold'] },
      { slug: 'iced-orange-coffee', title: 'آیس اورنج کافی', latin: 'Iced Orange Coffee', ...lines(310000, 280000), tags: ['cold'] },
      { slug: 'iced-matcha-latte', title: 'آیس لته ماچا', latin: 'Iced Matcha Latte', price: 310000, tags: ['cold', 'dairy'] },
      { slug: 'iced-matcha', title: 'آیس ماچا', latin: 'Iced Matcha', price: 245000, tags: ['cold'] },
      { slug: 'iced-spirulina-latte', title: 'آیس لته اسپرولینا', latin: 'Iced Spirulina Latte', price: 410000, tags: ['cold', 'dairy', 'caffeine-free'] },
    ],
  },
  {
    slug: 'hot-bar',
    temp: 'hot',
    title: 'نوشیدنی‌های گرم',
    emblem: 'dhow',
    ink: 'vermilion',
    order: 30,
    items: [
      { slug: 'hot-chocolate', title: 'هات چاکلت', price: 250000 },
      { slug: 'masala', title: 'ماسالا', price: 230000 },
      { slug: 'karak', title: 'چای کرک', price: 250000 },
      { slug: 'pistachio-saffron-milk', title: 'شیر پسته زعفران', latin: 'Pistachio Saffron Milk', price: 250000, tags: ['hot', 'dairy', 'nuts', 'caffeine-free'] },
      { slug: 'milk-tea', title: 'شیرچای (بلوچی)', price: 230000 },
      { slug: 'warm-milk', title: 'شیر گرم', latin: 'Warm Milk', price: 90000, tags: ['hot', 'dairy', 'caffeine-free'] },
      { slug: 'honey-cinnamon-milk', title: 'شیر عسل دارچین', latin: 'Honey Cinnamon Milk', price: 195000, tags: ['hot', 'dairy', 'caffeine-free'] },
    ],
  },
  {
    slug: 'tea',
    temp: 'hot',
    title: 'چای و دمنوش',
    emblem: 'estekan',
    ink: 'palm',
    order: 40,
    items: [
      { slug: 'black-tea', title: 'چای سیاه', description: 'چای سیاه، گل، دارچین، نبات.', price: 90000 },
      { slug: 'green-tea', title: 'چای سبز بهارنارنج', price: 140000 },
      { slug: 'saffron-tea', title: 'چای زعفران', price: 120000 },
      { slug: 'cinnamon-tea', title: 'چای دارچین', price: 110000 },
      { slug: 'sour-tea', title: 'چای ترش', price: 140000 },
      { slug: 'borage', title: 'دمنوش گل گاوزبان', latin: 'Borage Infusion', price: 140000, tags: ['hot', 'caffeine-free'] },
      { slug: 'tohfeh', title: 'دمنوش تحفه', price: 140000, tags: ['hot'] },
      { slug: 'vasht', title: 'دمنوش وشت', price: 140000, tags: ['hot'] },
      { slug: 'tihoo', title: 'دمنوش تیهو', price: 140000, tags: ['hot'] },
      { slug: 'hoor', title: 'دمنوش هور', price: 140000, tags: ['hot'] },
      { slug: 'liv', title: 'دمنوش لیو', price: 140000, tags: ['hot'] },
      { slug: 'zhivar', title: 'دمنوش ژیوار', description: 'چای سفید.', latin: 'White Tea', price: 140000, tags: ['hot'] },
    ],
  },
  {
    slug: 'sherbets',
    temp: 'cold',
    title: 'شربت خنک‌نوش',
    emblem: 'whaleshark',
    ink: 'tile',
    order: 50,
    items: [
      { slug: 'vimto', title: 'ویمتو', price: 180000, variants: [['کلاسیک', null], ['سودا', 200000]] },
      { slug: 'sunquick', title: 'سانکوییک', price: 180000, variants: [['کلاسیک', null], ['سودا', 200000]] },
      { slug: 'chicory', title: 'عرق کاسنی', price: 160000 },
      { slug: 'taroneh', title: 'عرق طارونه', price: 160000 },
      { slug: 'rose-saffron', title: 'عرق گلاب زعفران', price: 180000 },
      { slug: 'mint-distillate', title: 'عرق نعنا', latin: 'Mint Distillate', price: 140000, tags: ['cold', 'caffeine-free'] },
      { slug: 'four-distillates', title: 'چهارعرق', latin: 'Four Herbal Distillates', price: 180000, tags: ['cold', 'caffeine-free', 'local'] },
      { slug: 'iced-chocolate', title: 'آیس چاکلت', latin: 'Iced Chocolate', price: 250000, tags: ['cold', 'dairy'] },
      { slug: 'soda', title: 'نوشابه', latin: 'Soda', price: 200000, tags: ['cold'] },
    ],
  },
  {
    slug: 'juices',
    temp: 'cold',
    title: 'آبمیوه و ماکتل',
    emblem: 'iced',
    ink: 'saffron',
    order: 52,
    items: [
      { slug: 'lemonade', title: 'لیموناد', price: 210000 },
      { slug: 'mojito', title: 'موهیتو', price: 220000 },
      { slug: 'watermelon-juice', title: 'آب هندونه', latin: 'Watermelon Juice', price: 230000, tags: ['cold', 'caffeine-free', 'vegan'] },
      { slug: 'orange-juice', title: 'آب پرتقال', latin: 'Orange Juice', price: 280000, tags: ['cold', 'caffeine-free', 'vegan'] },
      { slug: 'cantaloupe-juice', title: 'آب طالبی', latin: 'Cantaloupe Juice', price: 230000, tags: ['cold', 'caffeine-free', 'vegan'] },
      { slug: 'banana-milk', title: 'شیرموز', latin: 'Banana Milk', price: 280000, tags: ['cold', 'dairy', 'caffeine-free'] },
      // the bar's own mocktails (Dani, 2026-11-03): the guest reads what is in the glass, never the recipe's grams
      { slug: 'darling-drink', title: 'دارلینگ درینک', latin: 'Darling Drink', description: 'توت‌فرنگی، آلبالو، آب آلبالو، آب آناناس، سیروپ بابل‌گام، سودا.', price: null, tags: ['cold', 'caffeine-free', 'vegan'] },
      { slug: 'ocean-drink', title: 'اوشن درینک', latin: 'Ocean Drink', description: 'آناناس، آب آناناس، سیروپ نارگیل، بلوکاراسائو، آب لیموی تازه، سودا.', price: null, tags: ['cold', 'caffeine-free', 'vegan'] },
      { slug: 'devils-drink', title: 'دویلز درینک', latin: 'Devils Drink', description: 'زرشک، آلبالو، لیمو، آب آلبالو، آب انار، سیروپ رزبری، نمک و فلفل، سودا.', price: null, tags: ['cold', 'caffeine-free', 'vegan'] },
      { slug: 'calm-drink', title: 'کام درینک', latin: 'Calm Drink', description: 'آناناس، لیمو، آب آناناس، آب پرتقال، سانکوییک، سیروپ پشن، سیروپ بابل‌گام، سودا.', price: null, tags: ['cold', 'caffeine-free', 'vegan'] },
    ],
  },
  {
    slug: 'smoothies',
    temp: 'cold',
    title: 'اسموتی',
    intro: 'خانواده «بلو»، چهار اسموتی میوه‌ای کافه آبی.',
    emblem: 'iced',
    ink: 'tile',
    order: 53,
    items: [
      { slug: 'brave-blue', title: 'بریو بلو', latin: 'Brave Blue', description: 'انبه، آب انبه، توت‌فرنگی، سیروپ رزبری، سیروپ پشن.', price: null, tags: ['cold', 'caffeine-free', 'vegan'] },
      { slug: 'kind-blue', title: 'کایند بلو', latin: 'Kind Blue', description: 'شاتوت، انبه، آب انبه، بستنی، سیروپ بابل‌گام.', price: null, tags: ['cold', 'dairy', 'caffeine-free'] },
      { slug: 'wild-blue', title: 'وایلد بلو', latin: 'Wild Blue', description: 'شاتوت، توت‌فرنگی، آلبالو، آب آلبالو، آب لیموی تازه، سیروپ رزبری، کمی نمک.', price: null, tags: ['cold', 'caffeine-free', 'vegan'] },
      { slug: 'prize-blue', title: 'پرایز بلو', latin: 'Prize Blue', description: 'موز یخ‌زده، انبه، آناناس، آب انبه، آب آناناس.', price: null, tags: ['cold', 'caffeine-free', 'vegan'] },
    ],
  },
  {
    slug: 'shakes',
    temp: 'cold',
    title: 'شیک',
    emblem: 'iced',
    ink: 'vermilion',
    order: 51,
    items: [
      { slug: 'nutella-shake', title: 'شیک نوتلا', price: 530000 },
      { slug: 'espresso-shake', title: 'شیک اسپرسو', latin: 'Espresso Shake', ...lines(395000, 375000), tags: ['cold', 'dairy'] },
      { slug: 'peanut-shake', title: 'شیک بادام‌زمینی', price: 375000 },
      { slug: 'tahini-shake', title: 'شیک ارده', latin: 'Tahini Shake', price: 355000, tags: ['cold', 'dairy', 'caffeine-free'] },
      { slug: 'vanilla-shake', title: 'شیک وانیل', latin: 'Vanilla Shake', price: 330000, tags: ['cold', 'dairy', 'caffeine-free'] },
      { slug: 'brookie-shake', title: 'شیک بروکی', latin: 'Brookie Shake', price: 375000, tags: ['cold', 'dairy', 'gluten'] },
    ],
  },
  {
    slug: 'bakery',
    title: 'کیک و دسر',
    emblem: 'cake',
    ink: 'saffron',
    order: 80,
    items: [
      { slug: 'san-sebastian', title: 'چیزکیک سن‌سباستین', latin: 'San Sebastián Cheesecake', price: 310000, tags: ['dairy', 'gluten'] },
      { slug: 'chocolate-cake', title: 'کیک شکلاتی', latin: 'Chocolate Cake', price: 330000, tags: ['dairy', 'gluten'] },
      { slug: 'medovik', title: 'کیک مدویک', latin: 'Medovik', price: 335000, tags: ['dairy', 'gluten'] },
      { slug: 'carrot-cake', title: 'کیک هویج', latin: 'Carrot Cake', price: 310000, tags: ['dairy', 'gluten', 'nuts'] },
      { slug: 'tiramisu', title: 'تیرامیسو', latin: 'Tiramisu', price: 310000, tags: ['dairy', 'gluten'] },
      { slug: 'chocolate-croissant', title: 'کروسان شکلاتی', latin: 'Chocolate Croissant', price: 365000, tags: ['dairy', 'gluten'] },
      { slug: 'cookie', title: 'کوکی ساده', price: 175000, variants: [['دبل چاکلت', null], ['نوتلا پسته', null], ['کره بادام‌زمینی', null]] },
      { slug: 'nut-cookie', title: 'کوکی آجیلی', latin: 'Nut Cookie', price: 220000, variants: [['آجیلی', null], ['پسته', null]], tags: ['gluten', 'nuts'] },
      { slug: 'brookie', title: 'بروکی', latin: 'Brookie', price: 320000, tags: ['dairy', 'gluten'] },
      { slug: 'protein-bar', title: 'پروتئین بار', latin: 'Protein Bar', price: 100000, tags: [] },
      { slug: 'date-bar', title: 'خرمابار', latin: 'Date Bar', price: 100000, tags: ['local'] },
    ],
  },
  {
    slug: 'appetizers',
    title: 'پیش‌غذا',
    emblem: 'plate',
    ink: 'clay',
    order: 100,
    ...DINNER,
    items: [
      { slug: 'fries', title: 'سیب‌زمینی سرخ‌کرده', latin: 'French Fries', description: 'سیب‌زمینی، ادویه مخصوص، سس گوجه‌فرنگی.', price: 310000, tags: ['hot', 'vegan'] },
      { slug: 'hummus', title: 'دیپ حمص', latin: 'Hummus', description: 'حمص، نان بیروتی.', price: 390000, tags: ['vegan', 'gluten'] },
      // Restivo: ۳۹٬۰۰۰, likely a missing zero; left empty for the manager
      { slug: 'bean-salsa-dip', title: 'دیپ لوبیا سالسا', latin: 'Bean Salsa Dip', description: 'لوبیا قرمز، ماست، فلفل‌دلمه، جعفری، پیاز، سس سبز، چیلی، نان روستیک.', price: null, tags: ['dairy', 'gluten', 'vegetarian'] },
      { slug: 'cheesy-fries', title: 'سیب‌زمینی پنیری', latin: 'Cheesy Fries', description: 'سیب‌زمینی، پنیر پیتزا، پنیر گودا.', price: 480000, tags: ['hot', 'dairy', 'vegetarian'] },
      // Dani, 2026-11-10 (handwritten note)
      { slug: 'bacon-cheesy-fries', title: 'سیب‌زمینی پنیری با بیکن', latin: 'Bacon Cheesy Fries', description: 'سیب‌زمینی، پنیر پیتزا، پنیر گودا، بیکن.', price: 590000, tags: ['hot', 'dairy'] },
    ],
  },
  {
    slug: 'salads',
    title: 'سالاد',
    emblem: 'bowl',
    ink: 'palm',
    order: 110,
    ...DINNER,
    items: [
      { slug: 'caesar-grill', title: 'سالاد سزار گریل', latin: 'Grilled Caesar Salad', description: 'فیله مرغ، کاهو، پارمسان، کروتان، سس سزار.', price: 650000, tags: ['dairy', 'gluten'] },
      { slug: 'caesar-crispy', title: 'سالاد سزار سوخاری', latin: 'Crispy Caesar Salad', description: 'فیله مرغ سوخاری، کاهو، پارمسان، کروتان، سس سزار.', price: 690000, tags: ['dairy', 'gluten'] },
    ],
  },
  {
    // Dani, 2026-11-10 (handwritten note): the kitchen's paninis
    slug: 'panini',
    title: 'پنینی',
    emblem: 'plate',
    ink: 'saffron',
    order: 115,
    ...DINNER,
    items: [
      { slug: 'chicken-alfredo-panini', title: 'پنینی مرغ آلفردو', latin: 'Chicken Alfredo Panini', description: 'مرغ گریل، سس آلفردو.', price: 510000, tags: ['hot', 'dairy', 'gluten'] },
      { slug: 'chicken-cheese-panini', title: 'پنینی مرغ و پنیر', latin: 'Chicken & Cheese Panini', description: 'فیله مرغ، پنیر.', price: 450000, tags: ['hot', 'dairy', 'gluten'] },
      { slug: 'ham-cheese-panini', title: 'پنینی ژامبون گوشت', latin: 'Ham & Cheese Panini', description: 'ژامبون گوشت، پنیر ورقه‌ای.', price: 360000, tags: ['hot', 'dairy', 'gluten'] },
    ],
  },
  {
    slug: 'pasta',
    title: 'پاستا',
    emblem: 'plate',
    ink: 'vermilion',
    order: 120,
    ...DINNER,
    items: [
      { slug: 'alfredo-penne', title: 'پنه آلفردو', latin: 'Penne Alfredo', description: 'فیله مرغ، قارچ، پارمسان، جعفری، سیر، سس آلفردو.', price: 690000, tags: ['hot', 'dairy', 'gluten'] },
      { slug: 'pesto-penne', title: 'پنه پستو', latin: 'Penne Pesto', description: 'فیله مرغ، قارچ، پارمسان، گوجه خشک، سیر، سس پستو.', price: 690000, tags: ['hot', 'dairy', 'gluten', 'nuts'] },
      { slug: 'pasta-alfredo', title: 'پاستا آلفردو', latin: 'Pasta Alfredo', description: 'پاستا، سس آلفردو، پارمسان.', price: 590000, tags: ['hot', 'dairy', 'gluten'] },
    ],
  },
  {
    slug: 'plates',
    title: 'بشقاب',
    emblem: 'plate',
    ink: 'ink',
    order: 130,
    ...DINNER,
    items: [
      { slug: 'chicken-steak', title: 'استیک مرغ', latin: 'Chicken Steak', description: 'سینه مرغ، پوره سیب‌زمینی، قارچ، سس قارچ.', price: 790000, tags: ['hot', 'dairy'] },
      { slug: 'lasagna', title: 'لازانیا', latin: 'Lasagna', description: 'گوشت چرخ‌کرده، پنیر پیتزا، فلفل‌دلمه، قارچ، سس بشامل.', price: 690000, tags: ['hot', 'dairy', 'gluten'] },
    ],
  },
]

/** Restivo's «سیروپ» row (both bars): every flavour +۵۰٬۰۰۰ on the drink. The only shelf of choices the café has. */
export const SYRUP = { shelf: 'سیروپ', none: 'بدون سیروپ', flavours: ['کارامل', 'فندق', 'شکلات', 'آیریش', 'نارگیل', 'وانیل'], extra: 50000 }

/**
 * For the flavour map and the cup diagram: strength and sweetness (0–10) and the cup's layers
 * (bottom → top, %), from standard recipes and shown as approximate. Written only where an item
 * has none yet, so the manager's own reading stays.
 */
export const TASTE: Record<string, { t: [number, number]; l?: [Ingredient, number][] }> = {
  espresso: { t: [10, 0], l: [['espresso', 100]] },
  americano: { t: [8, 0], l: [['espresso', 30], ['water', 70]] },
  latte: { t: [4, 2], l: [['espresso', 20], ['milk', 60], ['foam', 20]] },
  cappuccino: { t: [6, 2], l: [['espresso', 33], ['milk', 33], ['foam', 34]] },
  cortado: { t: [7, 1], l: [['espresso', 50], ['milk', 50]] },
  mocha: { t: [5, 7], l: [['chocolate', 20], ['espresso', 30], ['milk', 40], ['foam', 10]] },
  'matcha-latte': { t: [4, 3], l: [['matcha', 25], ['milk', 55], ['foam', 20]] },
  matcha: { t: [6, 0], l: [['matcha', 100]] },
  'spirulina-latte': { t: [2, 4], l: [['spirulina', 25], ['milk', 55], ['foam', 20]] },
  'iced-americano': { t: [8, 0], l: [['espresso', 25], ['water', 45], ['ice', 30]] },
  'iced-latte': { t: [4, 2], l: [['espresso', 20], ['milk', 50], ['ice', 30]] },
  affogato: { t: [6, 8], l: [['icecream', 60], ['espresso', 40]] },
  'iced-mocha': { t: [5, 7], l: [['chocolate', 15], ['espresso', 25], ['milk', 30], ['ice', 20], ['cream', 10]] },
  'iced-romano': { t: [8, 1], l: [['espresso', 40], ['water', 30], ['ice', 30]] },
  'iced-orange-coffee': { t: [6, 5], l: [['orange', 45], ['espresso', 25], ['ice', 30]] },
  'iced-matcha-latte': { t: [4, 3], l: [['milk', 45], ['matcha', 25], ['ice', 30]] },
  'iced-matcha': { t: [5, 1], l: [['matcha', 30], ['water', 40], ['ice', 30]] },
  'iced-spirulina-latte': { t: [2, 4], l: [['spirulina', 20], ['milk', 50], ['ice', 30]] },
  'hot-chocolate': { t: [1, 9], l: [['chocolate', 45], ['milk', 45], ['foam', 10]] },
  masala: { t: [4, 5], l: [['tea', 50], ['milk', 50]] },
  karak: { t: [4, 7], l: [['tea', 55], ['milk', 45]] },
  'pistachio-saffron-milk': { t: [1, 6], l: [['saffron', 10], ['pistachio', 15], ['milk', 60], ['foam', 15]] },
  'milk-tea': { t: [3, 4], l: [['tea', 60], ['milk', 40]] },
  'warm-milk': { t: [0, 1], l: [['milk', 100]] },
  'honey-cinnamon-milk': { t: [1, 6], l: [['honey', 10], ['milk', 80], ['foam', 10]] },
  'black-tea': { t: [5, 0], l: [['tea', 100]] },
  'green-tea': { t: [3, 0], l: [['green-tea', 100]] },
  'saffron-tea': { t: [3, 2], l: [['tea', 80], ['saffron', 20]] },
  'cinnamon-tea': { t: [3, 1], l: [['tea', 100]] },
  'sour-tea': { t: [1, 1], l: [['hibiscus', 100]] },
  borage: { t: [1, 0], l: [['borage', 100]] },
  tohfeh: { t: [1, 0], l: [['herbal', 100]] },
  vasht: { t: [1, 0], l: [['herbal', 100]] },
  tihoo: { t: [1, 0], l: [['herbal', 100]] },
  hoor: { t: [1, 0], l: [['herbal', 100]] },
  liv: { t: [1, 0], l: [['herbal', 100]] },
  zhivar: { t: [2, 0], l: [['herbal', 100]] },
  vimto: { t: [0, 8], l: [['syrup', 35], ['soda', 40], ['ice', 25]] },
  sunquick: { t: [0, 8], l: [['orange', 40], ['water', 35], ['ice', 25]] },
  chicory: { t: [0, 0], l: [['distillate', 75], ['ice', 25]] },
  taroneh: { t: [0, 1], l: [['distillate', 75], ['ice', 25]] },
  'rose-saffron': { t: [0, 6], l: [['saffron', 15], ['rosewater', 60], ['ice', 25]] },
  'mint-distillate': { t: [0, 0], l: [['distillate', 75], ['ice', 25]] },
  'four-distillates': { t: [0, 0], l: [['distillate', 75], ['ice', 25]] },
  'iced-chocolate': { t: [1, 8], l: [['chocolate', 30], ['milk', 45], ['ice', 25]] },
  soda: { t: [0, 8], l: [['soda', 75], ['ice', 25]] },
  lemonade: { t: [0, 7], l: [['lemon', 30], ['water', 45], ['ice', 25]] },
  mojito: { t: [0, 6], l: [['lemon', 15], ['mint', 10], ['soda', 45], ['ice', 30]] },
  'watermelon-juice': { t: [0, 6], l: [['watermelon', 75], ['ice', 25]] },
  'orange-juice': { t: [0, 6], l: [['orange', 85], ['ice', 15]] },
  'cantaloupe-juice': { t: [0, 6], l: [['cantaloupe', 85], ['ice', 15]] },
  'banana-milk': { t: [0, 7], l: [['banana', 35], ['milk', 65]] },
  'nutella-shake': { t: [1, 10], l: [['chocolate', 35], ['icecream', 45], ['cream', 20]] },
  'espresso-shake': { t: [6, 7], l: [['espresso', 25], ['icecream', 55], ['cream', 20]] },
  'peanut-shake': { t: [1, 8], l: [['peanut', 20], ['icecream', 60], ['cream', 20]] },
  'tahini-shake': { t: [1, 7], l: [['tahini', 20], ['icecream', 60], ['cream', 20]] },
  'vanilla-shake': { t: [0, 9], l: [['icecream', 75], ['cream', 25]] },
  'brookie-shake': { t: [1, 10], l: [['chocolate', 25], ['icecream', 55], ['cream', 20]] },
  // the smoothies and mocktails, from the bar's own recipes (Dani, 2026-11-03)
  'darling-drink': { t: [0, 8], l: [['strawberry', 20], ['sour-cherry', 20], ['pineapple', 10], ['soda', 25], ['ice', 25]] },
  'ocean-drink': { t: [0, 6], l: [['pineapple', 30], ['curacao', 15], ['lemon', 5], ['soda', 25], ['ice', 25]] },
  'devils-drink': { t: [0, 4], l: [['sour-cherry', 20], ['pomegranate', 15], ['lemon', 10], ['soda', 30], ['ice', 25]] },
  'calm-drink': { t: [0, 7], l: [['pineapple', 20], ['orange', 25], ['lemon', 5], ['soda', 25], ['ice', 25]] },
  'brave-blue': { t: [0, 7], l: [['mango', 65], ['strawberry', 25], ['syrup', 10]] },
  'kind-blue': { t: [0, 8], l: [['mulberry', 30], ['mango', 50], ['icecream', 20]] },
  'wild-blue': { t: [0, 5], l: [['mulberry', 15], ['strawberry', 15], ['sour-cherry', 45], ['lemon', 15], ['syrup', 10]] },
  'prize-blue': { t: [0, 6], l: [['banana', 25], ['pineapple', 35], ['mango', 40]] },
}
