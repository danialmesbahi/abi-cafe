const paths = {
  previous: 'M6 3l5 5-5 5',
  next: 'M10 3L5 8l5 5',
  down: 'M3 6l5 5 5-5',
}

export function ShiftChevron({ direction }: { direction: keyof typeof paths }) {
  return <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[direction]} />
  </svg>
}
