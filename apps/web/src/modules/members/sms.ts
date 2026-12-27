import 'server-only'
import { maskMobile } from '@abi/contracts/members'
import { SITE_URL } from '@/lib/site'

/**
 * Who carries the code to the guest's phone. `smsir` sends it through sms.ir's verify API (a service
 * line and a template the manager registered in sms.ir's panel); `dev` only writes it to the server's
 * log, and only outside production. Never an advertising line: those don't reach numbers that have
 * blocked advertising SMS.
 */
export interface SmsDriver {
  name: string
  /** `mobile` is `912…` (10 digits); the code is Latin digits. Throws `SmsError` when nothing went out. */
  sendCode(mobile: string, code: string): Promise<void>
}

/** The provider refused or never answered. The message is safe to log: it holds no key, number or code. */
export class SmsError extends Error {
  override name = 'SmsError'
}

const dev: SmsDriver = {
  name: 'dev',
  async sendCode(mobile, code) {
    console.info(`[کارت آبی] code ${code} → ${maskMobile(mobile)} (dev SMS, nothing sent)`)
  },
}

/** sms.ir answers in a few hundred milliseconds; a guest waiting at the till should not wait longer than this. */
const SMSIR_TIMEOUT_MS = 10_000
export const SMSIR_VERIFY_URL = 'https://api.sms.ir/v1/send/verify'

/**
 * sms.ir's verify API (`POST /v1/send/verify`, header `X-API-KEY`): one template, one parameter for the
 * code. It answers `{ status: 1, data: { messageId, cost } }` when the message is on its way; any other
 * status is a refusal (wrong key, template not approved, no credit, …), with a message in Persian.
 */
export function smsirDriver({ apiKey, templateId, param }: { apiKey: string; templateId: number; param: string }): SmsDriver {
  return {
    name: 'smsir',
    async sendCode(mobile, code) {
      let res: Response
      try {
        res = await fetch(SMSIR_VERIFY_URL, {
          method: 'POST',
          headers: { 'X-API-KEY': apiKey, Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({ mobile: `0${mobile}`, templateId, parameters: [{ name: param, value: code }] }),
          signal: AbortSignal.timeout(SMSIR_TIMEOUT_MS),
          cache: 'no-store',
        })
      } catch (e) {
        throw new SmsError(`sms.ir unreachable (${(e as Error)?.name ?? 'error'})`)
      }
      const body = (await res.json().catch(() => null)) as { status?: number; message?: string } | null
      if (!res.ok || body?.status !== 1) {
        throw new SmsError(`sms.ir refused: HTTP ${res.status}, status ${body?.status ?? '?'}${body?.message ? `, ${String(body.message).slice(0, 120)}` : ''}`)
      }
    },
  }
}

const PROD = process.env.NODE_ENV === 'production'

/**
 * `npm run preview:main` is a production build on a developer's own machine, with no SMS account:
 * `LOCAL_PREVIEW_SMS=true` in its `.env` lets it show the code on the page. Showing the code means
 * anyone could sign in as any number, so it is refused on any site that runs on https.
 */
const localPreview = () => process.env.LOCAL_PREVIEW_SMS === 'true' && !SITE_URL.startsWith('https://')

/** sms.ir's settings, or null while one of them is missing (then no card can be opened). */
function smsirFromEnv(): SmsDriver | null {
  const apiKey = process.env.SMSIR_API_KEY?.trim()
  const templateId = Number(process.env.SMSIR_TEMPLATE_ID)
  if (!apiKey || !Number.isInteger(templateId) || templateId < 1) return null
  return smsirDriver({ apiKey, templateId, param: process.env.SMSIR_CODE_PARAM?.trim() || 'CODE' })
}

export function smsDriver(): SmsDriver | null {
  const which = process.env.SMS_PROVIDER ?? (PROD ? '' : 'dev')
  if (which === 'smsir') return smsirFromEnv()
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
