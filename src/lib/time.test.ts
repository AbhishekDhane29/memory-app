import { expect, test } from 'vitest'
import { formatTime } from './time'

test.each([['00:05', '12:05 am'], ['09:00', '9:00 am'], ['12:00', '12:00 pm'], ['16:30', '4:30 pm']])(
  '%s reads %s', (time, text) => expect(formatTime(time)).toBe(text),
)
