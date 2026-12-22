import { useSyncExternalStore } from 'react'
import type { Change } from './store'
import type { Data, StoreName } from './types'

export type Backup = { app: 'notebook'; format: 1; savedAt: number; data: Data }

export const makeBackup = (data: Data, now: number): string =>
  JSON.stringify({ app: 'notebook', format: 1, savedAt: now, data } satisfies Backup, null, 1)

type Check = (v: unknown) => boolean
const text: Check = (v) => typeof v === 'string'
const number: Check = (v) => typeof v === 'number' && Number.isFinite(v)
const day: Check = (v) => typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v)
const orNull = (c: Check): Check => (v) => v === null || c(v)
const shape = (fields: Record<string, Check>): Check => (v) =>
  typeof v === 'object' && v !== null && Object.entries(fields).every(([k, ok]) => ok((v as Record<string, unknown>)[k]))
const listOf = (c: Check): Check => (v) => Array.isArray(v) && v.every(c)

const shapes: Record<StoreName, Check> = {
  areas: shape({ id: text, name: text, order: number }),
  lists: shape({ id: text, areaId: text, name: text, order: number, kind: (v) => v === 'tasks' || v === 'checklist' || v === 'pipeline' }),
  tasks: shape({
    id: text, title: text, listId: orNull(text), when: orNull((v) => v === 'someday' || day(v)),
    time: orNull((v) => typeof v === 'string' && /^\d\d:\d\d$/.test(v)), note: text, steps: listOf(shape({ id: text, text, done: (v) => typeof v === 'boolean' })),
    repeatDays: orNull(number), createdAt: number, doneAt: orNull(number), droppedAt: (v) => v == null || number(v), order: number,
  }),
  days: shape({ id: day, journal: text, mood: orNull(text), learned: text, closedAt: orNull(number) }),
}

/** Throws an Error whose message can be shown to the user. */
export function readBackup(file: string): Backup {
  let b: Partial<Backup> | null
  try {
    b = JSON.parse(file)
  } catch {
    throw new Error('That file isn’t a backup from this app.')
  }
  if (b?.app !== 'notebook' || !number(b.savedAt)) throw new Error('That file isn’t a backup from this app.')
  if (b.format !== 1) throw new Error('That backup was made by a newer version of this app.')
  const { data } = b
  if (!data || !Object.entries(shapes).every(([name, ok]) => listOf(ok)(data[name as StoreName])))
    throw new Error('That backup is damaged, so it wasn’t used. Try an older one.')
  return b as Backup
}

/** The changes that turn what's here into exactly what's in the backup. */
export function restoreChanges(current: Data, next: Data): Change[] {
  return (Object.keys(shapes) as StoreName[]).flatMap((store) => {
    const keep = new Set<string>(next[store].map((x) => x.id))
    return [
      ...current[store].filter((x) => !keep.has(x.id)).map((x) => ({ store, remove: x.id })),
      ...next[store].map((put) => ({ store, put })),
    ] as Change[]
  })
}

// When you last saved a backup, or said "not now". Belongs to this browser, not to the notebook.
const KEY = 'backup'
type Times = { savedAt?: number; snoozedAt?: number }
const listeners = new Set<() => void>()
const read = () => localStorage.getItem(KEY) ?? '{}'
export function setBackupTimes(change: Times) {
  localStorage.setItem(KEY, JSON.stringify({ ...JSON.parse(read()), ...change }))
  listeners.forEach((l) => l())
}
export const useBackupTimes = (): Times =>
  JSON.parse(useSyncExternalStore((l) => (listeners.add(l), () => void listeners.delete(l)), read))

const WEEK = 7 * 24 * 60 * 60 * 1000
/** A week of tasks with no backup, and not put off in the last week. */
export function backupDue(tasks: Data['tasks'], { savedAt, snoozedAt }: Times, now: number): boolean {
  if (!tasks.length) return false
  const since = Math.max(savedAt ?? Math.min(...tasks.map((t) => t.createdAt)), snoozedAt ?? 0)
  return now - since >= WEEK
}
