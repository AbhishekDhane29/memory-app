import { useSyncExternalStore } from 'react'
import { toDay } from './days'

const minute = () => Math.floor(Date.now() / 60_000)
const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 10_000)
  document.addEventListener('visibilitychange', onChange)
  return () => {
    clearInterval(timer)
    document.removeEventListener('visibilitychange', onChange)
  }
}

/** Today's date and the time, kept current while the app stays open. */
export function useNow() {
  const now = new Date(useSyncExternalStore(subscribe, minute) * 60_000)
  return { today: toDay(now), time: now.toTimeString().slice(0, 5) }
}
