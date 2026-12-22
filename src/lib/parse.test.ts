import { expect, test } from 'vitest'
import { dayName } from './days'
import { parse } from './parse'

const today = '2026-12-22' // a Tuesday
const t = (text: string) => {
  const { title, when = '-', time = '-' } = parse(text, today)
  return [title, when, time].join(' | ')
}

test.each([
  ['Dentist at 3', 'Dentist | - | 15:00'],
  ['Dentist at 9', 'Dentist | - | 09:00'],
  ['Call Anna tomorrow at 3', 'Call Anna | 2026-12-23 | 15:00'],
  ['Call Anna at 3 tomorrow', 'Call Anna | 2026-12-23 | 15:00'],
  ['Call Rahul 4:30pm', 'Call Rahul | - | 16:30'],
  ['Call Rahul at 4:30', 'Call Rahul | - | 16:30'],
  ['Flight 09:40 on Friday', 'Flight | 2026-12-25 | 09:40'],
  ['Lunch with Sam at noon', 'Lunch with Sam | - | 12:00'],
  ['Pay rent by 5 pm', 'Pay rent | - | 17:00'],
  ['12 am release', 'release | - | 00:00'],
  ['Watch a film tonight', 'Watch a film | 2026-12-22 | 19:00'],
  ['Watch a film tonight at 9pm', 'Watch a film | 2026-12-22 | 21:00'],
  ['Run tomorrow morning', 'Run | 2026-12-23 | 09:00'],
  ['Laundry this weekend', 'Laundry | 2026-12-26 | -'],
  ['Gym on tue', 'Gym | 2026-12-29 | -'],
  ['Gym next friday', 'Gym | 2027-01-01 | -'],
  ['Plan trip next week', 'Plan trip | 2026-12-28 | -'],
  ['Follow up in 3 days', 'Follow up | 2026-12-25 | -'],
  ['Renew passport 14 January', 'Renew passport | 2027-01-14 | -'],
  ['Party on Dec 31st at 8pm', 'Party | 2026-12-31 | 20:00'],
  ['Learn piano someday', 'Learn piano | someday | -'],
])('%s', (text, result) => expect(t(text)).toBe(result))

test.each([
  'Read 3 chapters', 'Meet at 3 Main Street', 'Buy sun cream', 'Update sat nav', 'Write up Monday’s notes',
  'Morning run', 'May need new shoes', 'Buy 2 tickets', 'Plan for 2027', 'Tomorrow', 'Look at 5 flats',
  'Book 31 February', 'Shift 3-4pm', 'Marchand 5', 'Fix 16:9 video',
])('%s stays as written', (text) => expect(t(text)).toBe(`${text} | - | -`))

test('day names', () => {
  const names = ['2026-12-22', '2026-12-23', '2026-12-21', '2026-12-28', '2026-12-29', '2027-01-14']
  expect(names.map((d) => dayName(d, today))).toEqual([
    'Today', 'Tomorrow', 'Yesterday', 'Monday', 'Tuesday 29 December', 'Thursday 14 January 2027',
  ])
})
