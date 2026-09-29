import 'server-only'
import { cache } from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'

/** One Payload instance per server process; deduped per request by React cache. */
export const getPayloadClient = cache(() => getPayload({ config }))
