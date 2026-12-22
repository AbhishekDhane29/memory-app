import type { Day, Task } from '../data/types'
import { addDays, toDay } from './days'

const doneOn = (t: Task) => (t.doneAt ? toDay(new Date(t.doneAt)) : null)

/** Open, or finished today: ticked tasks stay in place until tomorrow. */
export const isCurrent = (t: Task, today: Day) => !t.droppedAt && (!t.doneAt || doneOn(t) === today)
export const isOpen = (t: Task) => !t.doneAt && !t.droppedAt

const byTime = (a: Task, b: Task) => (a.time ?? '99').localeCompare(b.time ?? '99') || a.order - b.order
const byDay = (a: Task, b: Task) => String(a.when).localeCompare(String(b.when)) || byTime(a, b)
export const sorted = (tasks: Task[]) => [...tasks].sort(byDay)

/** Every current task lands in exactly one group. */
export function groups(tasks: Task[], today: Day) {
  const current = sorted(tasks.filter((t) => isCurrent(t, today)))
  const tomorrow = addDays(today, 1)
  const week = addDays(today, 7)
  const dated = (test: (d: Day) => boolean) => current.filter((t) => t.when && t.when !== 'someday' && test(t.when))
  return {
    earlier: dated((d) => d < today),
    today: dated((d) => d === today),
    tomorrow: dated((d) => d === tomorrow),
    week: dated((d) => d > tomorrow && d <= week),
    later: dated((d) => d > week),
    someday: current.filter((t) => t.when === 'someday'),
    unsorted: current.filter((t) => t.when === null && !t.listId),
    undated: current.filter((t) => t.when === null && t.listId),
  }
}
