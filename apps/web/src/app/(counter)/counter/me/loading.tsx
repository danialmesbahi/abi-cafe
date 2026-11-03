import { SkeletonBody } from '@/modules/counter/components/PageLoading'

export default function Loading() {
  return (
    <div role="status">
      <span className="sr-only">یک لحظه…</span>
      <SkeletonBody kind="me" />
    </div>
  )
}
