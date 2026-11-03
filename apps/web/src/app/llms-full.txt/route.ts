import { llmsText } from '@/modules/site/llms'

export const revalidate = 3600

/** /llms-full.txt: /llms.txt plus each menu item's link and every published story in full. */
export function GET() {
  return llmsText({ full: true })
}
