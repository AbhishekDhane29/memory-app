import type { Time } from '../data/types'

/** "15:00" → "3:00 pm" */
export function formatTime(time: Time): string {
  const [h = 0, m = 0] = time.split(':').map(Number)
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`
}
