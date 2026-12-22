/**
 * Cafe Abi: Payload configuration (the CMS/admin + data layer of the modular monolith).
 *
 * Domains register their collections here but own them in src/modules/<domain>:
 *   identity · media · menu · content (journal) · surveys · voices · analytics · site
 * Future modules (store, careers, artists, exhibitions, events) plug in the same way.
 */
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { s3Storage } from '@payloadcms/storage-s3'
import { en } from '@payloadcms/translations/languages/en'
import { fa } from '@payloadcms/translations/languages/fa'
import { networkInterfaces } from 'os'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { AnalyticsEvents } from './modules/analytics/collections/AnalyticsEvents'
import { Posts } from './modules/content/collections/Posts'
import { JournalMarks, JournalNotes } from './modules/content/collections/Guestbook'
import { GamePasses } from './modules/games/collections/GamePasses'
import { CafeTables } from './modules/tables/collections/CafeTables'
import { CallDuties, TableCalls } from './modules/tables/collections/TableCalls'
import { CardRulesGlobal, memberCollections } from './modules/members/collections'
import { Authors, JournalCategories, Tags } from './modules/content/collections/Taxonomy'
import { AuditLog } from './modules/identity/collections/AuditLog'
import { Users } from './modules/identity/collections/Users'
import { notifyVoiceTask, purgeAnalyticsTask } from './modules/jobs'
import { Media } from './modules/media/collections/Media'
import { Tracks } from './modules/music/collections/Tracks'
import { MenuCategories } from './modules/menu/collections/MenuCategories'
import { PriceChanges } from './modules/menu/collections/PriceChanges'
import { MenuItems } from './modules/menu/collections/MenuItems'
import { MenuChoices } from './modules/menu/collections/MenuChoices'
import { StaffPhotos } from './modules/identity/collections/StaffPhotos'
import { HomePage, SiteSettings } from './modules/site/globals'
import { EngineLog, EngineRoom } from './modules/engine/collections'
import { bootEngine } from './modules/engine/boot'
import { SurveyResponses } from './modules/surveys/collections/SurveyResponses'
import { Surveys } from './modules/surveys/collections/Surveys'
import { VoicePhotos } from './modules/voices/collections/VoicePhotos'
import { Voices } from './modules/voices/collections/Voices'
import { migrations } from './migrations'
import { ALT_URLS, SECURE_COOKIES } from './lib/site'
import { StaffNoteMarks, StaffNotes } from './modules/team/collections/StaffNotes'
import { AttendanceEntries, DutyPlans, AttendanceSites } from './modules/shifts/attendance/collections'
import { ShiftCoverage, StaffShifts, StaffAbsences } from './modules/shifts/collections'
import { persianText } from './lib/persianText'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

/**
 * Locally (dev, or `npm run preview` on plain http), staff test on their phones over the café
 * Wi-Fi (http://<this PC's IP>:3000): Payload only trusts session cookies from listed origins,
 * so list this machine's LAN addresses. The real site (production on HTTPS) trusts its own URL only.
 */
const devOrigins =
  SECURE_COOKIES
    ? []
    : Object.values(networkInterfaces())
        .flat()
        .filter((n) => n && n.family === 'IPv4' && !n.internal)
        .map((n) => `http://${n!.address}:${process.env.PORT || 3000}`)
const useS3 = Boolean(process.env.S3_BUCKET)

if (process.env.NODE_ENV === 'production' && (process.env.PAYLOAD_SECRET ?? '').length < 32) {
  throw new Error('PAYLOAD_SECRET must be set to a random string of at least 32 characters in production.')
}

export default buildConfig({
  serverURL: siteUrl,
  secret: process.env.PAYLOAD_SECRET || 'dev-only-secret-change-me-dev-only-secret',
  csrf: [siteUrl, ...ALT_URLS, ...devOrigins],
  cors: [siteUrl, ...ALT_URLS],
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: {
      titleSuffix: ' | کافه آبی',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/brand/favicon.svg' }],
    },
    components: {
      graphics: {
        Logo: '/modules/site/admin/Brand#AdminLogo',
        Icon: '/modules/site/admin/Brand#AdminIcon',
      },
      beforeDashboard: ['/modules/analytics/admin/Insights#Insights'],
    },
    dateFormat: 'yyyy/MM/dd HH:mm',
  },
  i18n: {
    supportedLanguages: { fa, en },
    fallbackLanguage: 'fa',
  },
  localization: {
    locales: [{ code: 'fa', label: 'فارسی', rtl: true }],
    defaultLocale: 'fa',
    fallback: true,
  },
  collections: [
    // identity
    Users,
    StaffPhotos,
    AuditLog,
    StaffNotes,
    ShiftCoverage,
    StaffShifts,
    StaffAbsences,
    AttendanceEntries,
    DutyPlans,
    AttendanceSites,
    StaffNoteMarks,
    // media
    Media,
    // menu
    MenuCategories,
    MenuItems,
    MenuChoices,
    PriceChanges,
    // content
    Posts,
    JournalCategories,
    Tags,
    Authors,
    JournalNotes,
    JournalMarks,
    // feedback
    Surveys,
    SurveyResponses,
    Voices,
    VoicePhotos,
    // games
    GamePasses,
    // «کارت آبی» (guests' own cards)
    ...memberCollections,
    // music
    Tracks,
    // analytics
    AnalyticsEvents,
    CafeTables,
    TableCalls,
    CallDuties,
    // «موتورخانه» (the developer's switches; closed to everyone through Payload)
    EngineLog,
  ],
  globals: [SiteSettings, HomePage, EngineRoom, CardRulesGlobal],
  // «موتورخانه»: the switches are in force from the first request on (proxy, access rules, pages)
  onInit: async (payload) => {
    await bootEngine(payload)
  },
  editor: lexicalEditor(),
  graphQL: { disable: true },
  upload: { limits: { fileSize: 15 * 1024 * 1024 } },
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    migrationDir: path.resolve(dirname, 'migrations'),
    // Development uses schema push; production applies versioned migrations when the server
    // boots (never inside `next build`, whose parallel workers would race each other; CI/Docker
    // runs `npm run migrate` before building).
    // A local demo uses the existing dev-pushed schema; production migrations would reset its data.
    prodMigrations: process.env.NEXT_PHASE === 'phase-production-build' || process.env.SKIP_DB_MIGRATIONS === 'true' ? undefined : migrations,
  }),
  sharp,
  jobs: {
    tasks: [notifyVoiceTask, purgeAnalyticsTask],
    autoRun: [
      { cron: '*/1 * * * *', queue: 'default', limit: 20 },
      { cron: '*/15 * * * *', queue: 'maintenance', limit: 5 },
    ],
    jobsCollectionOverrides: ({ defaultJobsCollection }) => ({
      ...defaultJobsCollection,
      admin: { ...defaultJobsCollection.admin, hidden: true },
    }),
  },
  plugins: [
    persianText(),
    seoPlugin({
      collections: ['posts'],
      uploadsCollection: 'media',
      generateTitle: ({ doc }) => `${(doc as { title?: string }).title ?? ''} | مجله کافه آبی`,
      generateDescription: ({ doc }) => (doc as { excerpt?: string }).excerpt ?? '',
      generateURL: ({ doc }) => `${siteUrl}/journal/${(doc as { slug?: string }).slug ?? ''}`,
    }),
    s3Storage({
      enabled: useS3,
      collections: {
        media: { prefix: 'media' },
        'staff-photos': { prefix: 'staff-photos' },
        voices: { prefix: 'voices' },
        'voice-photos': { prefix: 'voice-photos' },
        'member-photos': { prefix: 'member-photos' },
        tracks: { prefix: 'tracks' },
      },
      bucket: process.env.S3_BUCKET || 'unset',
      config: {
        endpoint: process.env.S3_ENDPOINT || undefined,
        region: process.env.S3_REGION || 'us-east-1',
        forcePathStyle: process.env.S3_FORCE_PATH_STYLE === 'true',
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
      },
    }),
  ],
})
