import type { Day, Task } from '../data/types'

const pad = (n: number) => String(n).padStart(2, '0')
export const toDay = (d: Date): Day => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
export const toDate = (day: Day) => {
  const [y = 0, m = 1, d = 1] = day.split('-').map(Number)
  return new Date(y, m - 1, d)
}
export function addDays(day: Day, n: number): Day {
  const d = toDate(day)
  d.setDate(d.getDate() + n)
  return toDay(d)
}
/** Saturday, or today if it already is the weekend. */
export function weekend(today: Day): Day {
  const w = toDate(today).getDay()
  return w === 0 || w === 6 ? today : addDays(today, 6 - w)
}

/** "Today", "Tomorrow", "Saturday", "Thursday 14 January" */
export function dayName(day: Day, today: Day): string {
  if (day === today) return 'Today'
  if (day === addDays(today, 1)) return 'Tomorrow'
  if (day === addDays(today, -1)) return 'Yesterday'
  const date = toDate(day)
  const weekday = date.toLocaleDateString('en-GB', { weekday: 'long' })
  if (day > today && day < addDays(today, 7)) return weekday
  const month = date.toLocaleDateString('en-GB', { month: 'long' })
  const year = date.getFullYear() === toDate(today).getFullYear() ? '' : ` ${date.getFullYear()}`
  return `${weekday} ${date.getDate()} ${month}${year}`
}

export const whenName = (when: Task['when'], today: Day) =>
  when === null ? 'No date yet' : when === 'someday' ? 'Someday' : dayName(when, today)
