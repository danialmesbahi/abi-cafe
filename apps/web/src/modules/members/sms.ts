import 'server-only'
import { maskMobile } from '@abi/contracts/members'
import { SITE_URL } from '@/lib/site'

/**
 * Who carries the code to the guest's phone. The real provider (sms.ir, Kavenegar, …) is chosen
 * later; until then `dev` only writes the code to the server's log, and only outside production.
 * The message must go out on a service line from an approved template, never an advertising line.
 */
export interface SmsDriver {
  name: string
  /** `mobile` is `912…` (10 digits); the code is Latin digits. */
  sendCode(mobile: string, code: string): Promise<void>
}

const dev: SmsDriver = {
  name: 'dev',
  async sendCode(mobile, code) {
    console.info(`[کارت آبی] code ${code} → ${maskMobile(mobile)} (dev SMS, nothing sent)`)
  },
}

const PROD = process.env.NODE_ENV === 'production'

/**
 * `npm run preview:main` is a production build on a developer's own machine, with no SMS account:
 * `LOCAL_PREVIEW_SMS=true` in its `.env` lets it show the code on the page. Showing the code means
 * anyone could sign in as any number, so it is refused on any site that runs on https.
 */
const localPreview = () => process.env.LOCAL_PREVIEW_SMS === 'true' && !SITE_URL.startsWith('https://')

export function smsDriver(): SmsDriver | null {
  const which = process.env.SMS_PROVIDER ?? (PROD ? '' : 'dev')
  if (which === 'dev' && (!PROD || localPreview())) return dev
  return null
}

/** The dev driver shows the code on the card itself, so a phone on the LAN can try it. */
export const showsCodeOnScreen = () => smsDriver()?.name === 'dev'

/**
 * «کارت آبی» is off until the manager turns it on (`MEMBERS_ENABLED=true`) and an SMS provider is
 * set. In development it is on unless `MEMBERS_ENABLED=false`.
 */
export function membersEnabled(): boolean {
  const flag = process.env.MEMBERS_ENABLED
  const on = flag === 'true' || (!PROD && flag !== 'false')
  return on && smsDriver() !== null
}
