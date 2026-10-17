/** The stats room's ranges and sections: plain constants, shared by the page (server) and the room (client). */
export const RANGES = {
  today: { days: 1, label: 'امروز', prev: 'دیروز تا همین ساعت' },
  '7': { days: 7, label: '۷ روز', prev: '۷ روز قبلش' },
  '30': { days: 30, label: '۳۰ روز', prev: '۳۰ روز قبلش' },
  '90': { days: 90, label: '۹۰ روز', prev: '۹۰ روز قبلش' },
} as const
export type RangeKey = keyof typeof RANGES
export const rangeOf = (v: string | undefined): RangeKey => (v && v in RANGES ? (v as RangeKey) : '7')

export const VIEWS = ['overview', 'menu', 'guests', 'voices', 'music', 'surveys', 'games', 'health'] as const
export type ViewKey = (typeof VIEWS)[number]
export const viewOf = (v: string | undefined): ViewKey => (VIEWS as readonly string[]).includes(v ?? '') ? (v as ViewKey) : 'overview'
