import { href } from '../lib/route'
import { formatTime } from '../lib/time'
import { toDay, whenName } from '../lib/days'
import { makeBackup, restoreChanges, setBackupTimes, type Backup } from './backup'
import { store, type Change } from './store'
import type { Day, Task } from './types'
import { say, setUI, titleId, type Message } from './ui'

/** If what was focused has gone from the page, move to something sensible instead of losing the user's place. */
function keepFocus(id?: string) {
  setTimeout(() => {
    if (document.activeElement !== document.body) return
    const next = (id && document.getElementById(titleId(id))) || document.querySelector<HTMLElement>('h1')
    next?.focus()
  }, 50)
}

/** Save, then say what happened with Undo. Returns whether it was saved. */
async function act(changes: Change[], message?: Omit<Message, 'key' | 'undo'>, focus?: string): Promise<boolean> {
  try {
    const undo = await store.save(...changes)
    if (message) say({ ...message, undo })
    keepFocus(focus)
    return true
  } catch (error) {
    console.error(error)
    say({ text: 'That wasn’t saved. Your browser may be out of space.' })
    return false
  }
}
const put = (task: Task): Change => ({ store: 'tasks', put: task })

/** The page where a task can be seen. */
const pageFor = (task: Task, today: Day) =>
  task.when === today ? href({ page: 'today' }) : task.when === null && task.listId ? href({ page: 'list', id: task.listId }) : href({ page: 'everything' })

const place = (task: Task, today: Day) => {
  const day = task.when || !task.listId ? whenName(task.when, today) : store.get().lists.find((l) => l.id === task.listId)?.name ?? 'No date yet'
  const name = day === 'No date yet' ? 'Not sorted yet' : day
  return task.time ? `${name} at ${formatTime(task.time)}` : name
}

export type Draft = Pick<Task, 'title' | 'when' | 'time' | 'listId'>

export async function addTask(draft: Draft, today: Day) {
  const now = Date.now()
  const task: Task = { ...draft, id: crypto.randomUUID(), note: '', steps: [], repeatDays: null, createdAt: now, doneAt: null, order: now }
  const saved = await act([put(task)], { text: 'Added to ', about: place(task, today), show: pageFor(task, today) })
  if (saved) {
    setUI({ newId: task.id })
    // Ask the browser not to clear this site's data when disk space runs low.
    void navigator.storage?.persist?.()
  }
  return saved
}

export const editTask = (task: Task, draft: Draft) =>
  act([put({ ...task, ...draft })], { text: 'Saved changes to ', about: draft.title }, task.id)

export const toggleTask = (task: Task) => act([put({ ...task, doneAt: task.doneAt ? null : Date.now() })])

export const setTime = (task: Task, time: Task['time']) =>
  act([put({ ...task, time })], time ? { text: '', about: task.title, after: ` is at ${formatTime(time)}` } : { text: 'Removed the time from ', about: task.title }, task.id)

export const moveTasks = (tasks: Task[], day: Day, today: Day) =>
  act(tasks.map((t) => put({ ...t, when: day })), {
    text: 'Moved ', about: tasks.length === 1 ? tasks[0]!.title : `${tasks.length} tasks`, after: ` to ${whenName(day, today)}`,
  }, tasks[0]?.id)

export const letGo = (task: Task) => act([put({ ...task, droppedAt: Date.now() })], { text: 'Let go of ', about: task.title })
export const deleteTask = (task: Task) => act([{ store: 'tasks', remove: task.id }], { text: 'Deleted ', about: task.title })

export function saveBackup() {
  const now = Date.now()
  const url = URL.createObjectURL(new Blob([makeBackup(store.get(), now)], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = `notebook-backup-${toDay(new Date(now))}.json`
  link.click()
  // Some browsers start the download a moment later.
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
  setBackupTimes({ savedAt: now })
  say({ text: 'Backup saved to your downloads' })
  keepFocus()
}

export const restore = (backup: Backup, day: string) =>
  act(restoreChanges(store.get(), backup.data), { text: 'Now using your backup from ', about: day })
