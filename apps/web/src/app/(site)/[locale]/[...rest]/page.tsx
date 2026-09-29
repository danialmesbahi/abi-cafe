import { notFound } from 'next/navigation'

/** Any unknown path under a locale renders the on-brand 404 inside the site layout. */
export default function CatchAll() {
  notFound()
}
