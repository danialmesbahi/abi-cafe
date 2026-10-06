import { llmsText } from '@/modules/site/llms'

export const revalidate = 3600

/** /llms.txt: the café in plain text for answer engines (modules/site/llms.ts). */
export function GET() {
  return llmsText()
}
