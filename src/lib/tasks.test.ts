import { expect, test } from 'vitest'
import type { Task } from '../data/types'
import { groups } from './tasks'

const today = '2026-12-22'
const at = (d: string) => new Date(`${d}T10:00`).getTime()
const task = (id: string, over: Partial<Task>): Task => ({
  id, title: id, listId: null, when: today, time: null, note: '', steps: [], repeatDays: null, createdAt: 0, doneAt: null, order: 0, ...over,
})

test('each task lands in one group, timed ones first', () => {
  const g = groups([
    task('any', {}), task('late', { time: '16:00' }), task('early', { time: '09:00' }),
    task('ticked today', { doneAt: at(today), order: 1 }), task('ticked before', { doneAt: at('2026-12-21') }), task('let go', { droppedAt: 1 }),
    task('overdue', { when: '2026-12-20' }), task('tomorrow', { when: '2026-12-23' }), task('day 7', { when: '2026-12-29' }),
    task('day 8', { when: '2026-12-30' }), task('someday', { when: 'someday' }), task('loose', { when: null }), task('milk', { when: null, listId: 'g' }),
  ], today)
  const ids = Object.fromEntries(Object.entries(g).map(([k, v]) => [k, v.map((t) => t.id)]))
  expect(ids).toEqual({
    earlier: ['overdue'], today: ['early', 'late', 'any', 'ticked today'], tomorrow: ['tomorrow'], week: ['day 7'], later: ['day 8'],
    someday: ['someday'], unsorted: ['loose'], undated: ['milk'],
  })
})
