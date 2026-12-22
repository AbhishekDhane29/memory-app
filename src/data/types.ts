export type Area = { id: string; name: string; order: number }

export type ListKind = 'tasks' | 'checklist' | 'pipeline'
export type List = { id: string; areaId: string; name: string; kind: ListKind; order: number }

/** A calendar day in local time, "2026-12-22". */
export type Day = string
/** 24-hour local time, "15:00". */
export type Time = string

export type Step = { id: string; text: string; done: boolean }

export type Task = {
  id: string
  title: string
  /** null = not sorted yet */
  listId: string | null
  /** null = no date chosen */
  when: Day | 'someday' | null
  time: Time | null
  note: string
  steps: Step[]
  /** Routine: due again this many days after it was last done. */
  repeatDays: number | null
  createdAt: number
  doneAt: number | null
  /** Let go: kept for the Logbook, no longer due. */
  droppedAt?: number | null
  order: number
}

/** One page of the notebook. closedAt is set when the day is closed out. */
export type DayPage = {
  id: Day
  journal: string
  mood: string | null
  learned: string
  closedAt: number | null
}

export type Data = { areas: Area[]; lists: List[]; tasks: Task[]; days: DayPage[] }
export type StoreName = keyof Data
