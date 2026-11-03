import { SkeletonBody } from '@/modules/counter/components/PageLoading'

/** «خانه» on its way: its picture's place and the outline of its cards (only if it takes a moment). */
export default function Loading() {
  return (
    <div role="status">
      <span className="sr-only">یک لحظه…</span>
      <SkeletonBody kind="home" />
    </div>
  )
}
