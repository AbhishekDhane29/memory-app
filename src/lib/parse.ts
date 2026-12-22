import type { Day, Time } from '../data/types'
import { addDays, toDate, toDay, weekend } from './days'

export type Parsed = { title: string; when?: Day | 'someday'; time?: Time }

const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
const full = DAYS.join('|')
const short = 'sun|mon|tues?|wed|thur?s?|fri|sat'
const month = '(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)(?:uary|ruary|ch|il|e|y|ust|t|tember|ober|ember)?'
const parts: Record<string, Time> = { morning: '09:00', afternoon: '15:00', evening: '19:00', night: '19:00' }
// "Monday's notes" is about Monday, not due on it.
const end = `(?![\\w'’])`
const re = (s: string) => new RegExp(s, 'i')
const pad = (n: number) => String(n).padStart(2, '0')

const partOfDay = re(`(?:(?<=\\b(?:tomorrow|${full})\\s)|\\b(?:in the|this)\\s+)(morning|afternoon|evening|night)${end}`)
const noon = re(`\\b(?:(?:at|by)\\s+)?noon${end}`)
const withAmPm = re(`(?<![-–:.\\d]\\s?)\\b(?:(?:at|by)\\s+)?(1[0-2]|0?[1-9])(?:[:.]([0-5]\\d))?\\s?([ap])\\.?m\\b\\.?`)
const clock = re(`(?<![-–:.\\d]\\s?)\\b(?:(?:at|by)\\s+)?([01]?\\d|2[0-3]):([0-5]\\d)(?![-–:\\d])`)
// A bare number is only a time after "at", and only where a street or a count couldn't follow.
const bare = re(`\\bat\\s+(1[0-2]|[1-9])(?=\\s*$|\\s*[,.!?;]|\\s+(?:on|today|tomorrow|with|for|this|next|in|about|${full})\\b)`)

function findTime(text: string): { time: Time; found: string } | undefined {
  let m
  if ((m = partOfDay.exec(text))) return { time: parts[m[1]!.toLowerCase()]!, found: m[0] }
  if ((m = noon.exec(text))) return { time: '12:00', found: m[0] }
  if ((m = withAmPm.exec(text)))
    return { time: `${pad((Number(m[1]) % 12) + (m[3]!.toLowerCase() === 'p' ? 12 : 0))}:${m[2] ?? '00'}`, found: m[0] }
  if ((m = clock.exec(text))) {
    const h = Number(m[1])
    // "4:30" is the afternoon, "04:30" and "9:30" are taken as written.
    return { time: `${pad(m[1]!.length === 1 && h >= 1 && h < 8 ? h + 12 : h)}:${m[2]}`, found: m[0] }
  }
  if ((m = bare.exec(text))) {
    const h = Number(m[1])
    return { time: `${pad(h < 8 ? h + 12 : h)}:00`, found: m[0] }
  }
  return
}

/** The next time this date comes round, or undefined if it doesn't exist. */
function nextDate(today: Day, monthIndex: number, day: number): Day | undefined {
  const year = toDate(today).getFullYear()
  for (const y of [year, year + 1]) {
    const d = new Date(y, monthIndex, day)
    if (d.getMonth() === monthIndex && toDay(d) >= today) return toDay(d)
  }
  return
}

function findDay(text: string, today: Day): { when: Day | 'someday'; found: string } | undefined {
  let m
  if ((m = re(`\\b(today|tomorrow|someday)${end}`).exec(text))) {
    const word = m[1]!.toLowerCase()
    return { when: word === 'today' ? today : word === 'tomorrow' ? addDays(today, 1) : 'someday', found: m[0] }
  }
  if ((m = re(`\\b(?:on\\s+)?(?:this|the)\\s+weekend${end}`).exec(text))) return { when: weekend(today), found: m[0] }
  if ((m = re(`\\bin\\s+(a|\\d{1,3})\\s+(day|week)s?${end}`).exec(text))) {
    const n = m[1]!.toLowerCase() === 'a' ? 1 : Number(m[1])
    return { when: addDays(today, n * (m[2]!.toLowerCase() === 'week' ? 7 : 1)), found: m[0] }
  }
  const weekday = toDate(today).getDay()
  if ((m = re(`\\bnext\\s+week${end}`).exec(text))) return { when: addDays(today, ((8 - weekday) % 7) || 7), found: m[0] }
  // Short names need a lead-in: "sun cream" and "sat nav" aren't dates.
  if ((m = re(`\\b(?:(on|this|next)\\s+(${full}|${short})|(${full}))${end}`).exec(text))) {
    const name = (m[2] ?? m[3])!.toLowerCase().slice(0, 3)
    const target = DAYS.findIndex((d) => d.startsWith(name))
    if (m[1]?.toLowerCase() === 'next') {
      const monday = addDays(today, ((8 - weekday) % 7) || 7)
      return { when: addDays(monday, (target + 6) % 7), found: m[0] }
    }
    return { when: addDays(today, (target - weekday + 7) % 7 || 7), found: m[0] }
  }
  const dayMonth = re(`\\b(?:on\\s+)?(?:the\\s+)?([12]?\\d|3[01])(?:st|nd|rd|th)?\\s+(?:of\\s+)?${month}${end}`).exec(text)
  const monthDay = re(`\\b(?:on\\s+)?${month}\\s+([12]?\\d|3[01])(?:st|nd|rd|th)?(?![\\w:])`).exec(text)
  m = dayMonth ?? monthDay
  if (m) {
    const [d, mon] = dayMonth ? [m[1]!, m[2]!] : [m[2]!, m[1]!]
    const when = nextDate(today, MONTHS.indexOf(mon.toLowerCase()), Number(d))
    if (when) return { when, found: m[0] }
  }
  return
}

const cut = (text: string, found: string) => text.replace(found, ' ')

/** Pull a day and a time out of ordinary words. Anything unclear stays in the title. */
export function parse(text: string, today: Day): Parsed {
  const plain = text.replace(/\s+/g, ' ').trim()
  const tonight = re(`\\btonight${end}`).exec(plain)
  let rest = tonight ? cut(plain, tonight[0]) : plain
  const time = findTime(rest)
  if (time) rest = cut(rest, time.found)
  const day = tonight ? { when: today, found: '' } : findDay(rest, today)
  if (day?.found) rest = cut(rest, day.found)

  const title = rest.replace(/\s+/g, ' ').replace(/\s+([,.!?;])/g, '$1').replace(/^[\s,;.]+|[\s,;]+$/g, '')
  if (!title) return { title: plain }
  const found = time?.time ?? (tonight ? '19:00' : undefined)
  return { title, ...(day && { when: day.when }), ...(found && { time: found }) }
}
