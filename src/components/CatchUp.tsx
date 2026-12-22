import { useState } from 'react'
import { letGo, moveTasks } from '../data/actions'
import type { Task } from '../data/types'
import { setUI } from '../data/ui'
import { dayName } from '../lib/days'
import { useNow } from '../lib/useNow'
import { Button } from './Button'
import { Nudge } from './Messages'

/** Unfinished tasks from before today. Nothing moves or disappears without asking. */
export function CatchUp({ tasks }: { tasks: Task[] }) {
  const { today } = useNow()
  const [single, setSingle] = useState(false)
  const task = tasks[0]
  if (!task) return null
  return (
    <div className="ds-tray">
      {tasks.length > 1 && !single ? (
        <Nudge
          actions={
            <>
              <Button small onClick={() => void moveTasks(tasks, today, today)}>Move all to today</Button>
              <Button small variant="quiet" onClick={() => setSingle(true)}>One at a time</Button>
            </>
          }
        >
          <strong>{tasks.length} tasks</strong> are left from earlier
        </Nudge>
      ) : (
        <Nudge
          actions={
            <>
              <Button small onClick={() => void moveTasks([task], today, today)}>Move to today</Button>
              <Button small onClick={() => setUI({ dialog: { kind: 'edit', id: task.id } })}>Pick a day</Button>
              <Button small variant="quiet" onClick={() => void letGo(task)}>Let it go</Button>
            </>
          }
        >
          From {dayName(task.when!, today).replace('Yesterday', 'yesterday')}: <strong>{task.title}</strong>
          {tasks.length > 1 && <span className="ds-meta"> and {tasks.length - 1} more</span>}
        </Nudge>
      )}
    </div>
  )
}
