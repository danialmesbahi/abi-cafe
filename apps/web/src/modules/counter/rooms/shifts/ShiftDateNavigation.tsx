'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { createContext, useContext, useEffect, useRef, useState, useTransition, type ReactNode, type RefObject } from 'react'
import { validDay } from '@/modules/shifts/time'
import { Button } from '@/ui/Button'
import kit from '../rooms.module.css'

type DateNavigation = {
  pendingDay: string | null
  pushDay: (day: string, href: string, restoreFocus?: boolean) => void
  focusDay: (day: string) => void
  takeFocus: (day: string) => boolean
}

const Context = createContext<DateNavigation | null>(null)

export function ShiftDateNavigation({ children }: { children: ReactNode }) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const [requestedDay, setRequestedDay] = useState<string | null>(null)
  const focusTarget = useRef<string | null>(null)
  return <Context.Provider value={{
    pendingDay: pending ? requestedDay : null,
    pushDay(day, href, restoreFocus = false) {
      focusTarget.current = restoreFocus ? day : null
      setRequestedDay(day)
      startTransition(() => router.push(href, { scroll: false }))
    },
    focusDay(day) { focusTarget.current = day },
    takeFocus(day) {
      if (focusTarget.current !== day) return false
      focusTarget.current = null
      return true
    },
  }}>{children}</Context.Provider>
}

function useDateNavigation() {
  const navigation = useContext(Context)
  if (!navigation) throw Error('ShiftDateNavigation is missing')
  return navigation
}

export function useShiftDateNavigation(day: string, button: RefObject<HTMLButtonElement | null>, ready: boolean) {
  const navigation = useDateNavigation()
  useEffect(() => {
    if (ready && !navigation.pendingDay && button.current && navigation.takeFocus(day)) {
      button.current.focus({ preventScroll: true })
    }
  }, [button, day, navigation, ready])
  return navigation
}

export function CalendarTaskLink({ day: initialDay, today }: { day: string; today: string }) {
  const selectedDay = useSearchParams().get('day')
  const { pendingDay } = useDateNavigation()
  const day = validDay(selectedDay) ? selectedDay : initialDay
  const past = day < today
  const label = past ? 'گزارش کارهای این روز' : 'فرستادن کار برای شیفت‌ها'
  return <Button surface="staff" aria-label={label} inert={!!pendingDay}
    href={past ? `/counter/tasks?day=${day}` : `/counter/tasks?shiftDay=${day}`}>
    <span className={kit.headActionLong}>{label}</span>
    <span className={kit.headActionShort}>{past ? 'کارهای این روز' : 'فرستادن کار'}</span>
  </Button>
}
