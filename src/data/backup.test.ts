import 'fake-indexeddb/auto'
import { IDBFactory } from 'fake-indexeddb'
import { beforeEach, expect, test } from 'vitest'
import { backupDue, makeBackup, readBackup, restoreChanges } from './backup'
import { createStore } from './store'
import type { Task } from './types'

const task = (id: string, over: Partial<Task> = {}): Task => ({
  id, title: id, listId: null, when: null, time: null, note: '', steps: [], repeatDays: null, createdAt: 0, doneAt: null, order: 0, ...over,
})
const opened = async () => {
  const s = createStore()
  await s.load()
  return s
}
beforeEach(() => void (globalThis.indexedDB = new IDBFactory()))

test('a wiped browser gets everything back, and restoring can be undone', async () => {
  const a = await opened()
  await a.save(
    { store: 'tasks', put: task('one', { when: '2026-12-22', time: '15:00', droppedAt: 5, steps: [{ id: 's', text: 'x', done: true }] }) },
    { store: 'days', put: { id: '2026-12-22', journal: 'Slow “morning” ☕', mood: null, learned: '', closedAt: null } },
  )
  const saved = a.get()
  const file = makeBackup(saved, 1)
  a.close()

  globalThis.indexedDB = new IDBFactory()
  let b = await opened()
  await b.save({ store: 'tasks', put: task('other') })
  const before = b.get()
  const undo = await b.save(...restoreChanges(b.get(), readBackup(file).data))
  b.close()
  b = await opened()
  const byId = (x: { id: string }, y: { id: string }) => x.id.localeCompare(y.id)
  const same = (x: typeof saved) => Object.fromEntries(Object.entries(x).map(([k, v]) => [k, [...v].sort(byId)]))
  expect(same(b.get())).toEqual(same(saved))
  b.close()

  const c = await opened()
  const undoC = await c.save(...restoreChanges(c.get(), before))
  expect(same(c.get())).toEqual(same(before))
  await undoC()
  expect(same(c.get())).toEqual(same(saved))
  expect(undo).toBeTypeOf('function')
})

test('wrong, newer and damaged files are refused with a reason', () => {
  const data = { areas: [], lists: [], tasks: [task('one')], days: [] }
  const good = JSON.parse(makeBackup(data, 1))
  expect(readBackup(JSON.stringify(good)).data).toEqual(data)
  expect(() => readBackup('hello')).toThrow('isn’t a backup')
  expect(() => readBackup('null')).toThrow('isn’t a backup')
  expect(() => readBackup('{"a":1}')).toThrow('isn’t a backup')
  expect(() => readBackup(JSON.stringify({ ...good, format: 2 }))).toThrow('newer version')
  expect(() => readBackup(JSON.stringify({ ...good, data: { ...data, tasks: undefined } }))).toThrow('damaged')
  expect(() => readBackup(JSON.stringify({ ...good, data: { ...data, tasks: [{ ...task('x'), when: 'soon' }] } }))).toThrow('damaged')
})

test('restoring 5,000 tasks is quick', async () => {
  const s = await opened()
  const tasks = Array.from({ length: 5000 }, (_, i) => task(`t${i}`))
  const start = performance.now()
  await s.save(...restoreChanges(s.get(), { ...s.get(), tasks }))
  expect(s.get().tasks).toHaveLength(5000)
  expect(performance.now() - start).toBeLessThan(2000)
})

test('reminds after a week, and again a week after "not now"', () => {
  const day = 864e5
  const tasks = [task('a', { createdAt: 10 * day })]
  expect(backupDue([], {}, 99 * day)).toBe(false)
  expect(backupDue(tasks, {}, 16 * day)).toBe(false)
  expect(backupDue(tasks, {}, 17 * day)).toBe(true)
  expect(backupDue(tasks, { savedAt: 15 * day }, 21 * day)).toBe(false)
  expect(backupDue(tasks, { savedAt: 15 * day }, 22 * day)).toBe(true)
  expect(backupDue(tasks, { savedAt: 15 * day, snoozedAt: 22 * day }, 28 * day)).toBe(false)
  expect(backupDue(tasks, { savedAt: 15 * day, snoozedAt: 22 * day }, 29 * day)).toBe(true)
})
