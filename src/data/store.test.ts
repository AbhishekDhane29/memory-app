import 'fake-indexeddb/auto'
import { IDBFactory } from 'fake-indexeddb'
import { beforeEach, expect, test } from 'vitest'
import { createStore } from './store'
import type { Task } from './types'

const task = (over: Partial<Task> = {}): Task => ({
  id: 't1', title: 'Haircut', listId: null, when: '2026-12-22', time: '15:00', note: '',
  steps: [], repeatDays: null, createdAt: 1, doneAt: null, order: 0, ...over,
})
const opened = async () => {
  const s = createStore()
  await s.load()
  return s
}
const reopened = async (s: ReturnType<typeof createStore>) => {
  s.close()
  return opened()
}

beforeEach(() => void (globalThis.indexedDB = new IDBFactory()))

test('starts with the default areas, once', async () => {
  const s = await opened()
  expect(s.get().areas).toHaveLength(6)
  const again = await reopened(s)
  expect(again.get().areas).toHaveLength(6)
  expect(again.get().lists).toHaveLength(7)
})

test('a saved task is still there after reopening', async () => {
  const s = await opened()
  await s.save({ store: 'tasks', put: task() })
  expect((await reopened(s)).get().tasks).toEqual([task()])
})

test('undo reverses add, edit and delete, and is saved too', async () => {
  let s = await opened()
  const undoAdd = await s.save({ store: 'tasks', put: task() })
  const undoEdit = await s.save({ store: 'tasks', put: task({ title: 'Dentist' }) })
  const undoDelete = await s.save({ store: 'tasks', remove: 't1' })
  expect(s.get().tasks).toEqual([])
  await undoDelete()
  expect(s.get().tasks[0]?.title).toBe('Dentist')
  await undoEdit()
  expect(s.get().tasks[0]?.title).toBe('Haircut')
  await undoAdd()
  s = await reopened(s)
  expect(s.get().tasks).toEqual([])
})

test('a failed save is taken back and reported', async () => {
  const s = await opened()
  const bad = task({ note: (() => {}) as unknown as string })
  await expect(s.save({ store: 'tasks', put: bad })).rejects.toThrow()
  expect(s.get().tasks).toEqual([])
  const good = task({ id: 't2' })
  await expect(s.save({ store: 'tasks', put: good }, { store: 'tasks', put: bad })).rejects.toThrow()
  expect((await reopened(s)).get().tasks).toEqual([])
})
