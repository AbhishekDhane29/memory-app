import { useId, useState, type FormEvent } from 'react'
import { setTime } from '../data/actions'
import type { Task, Time } from '../data/types'
import { formatTime } from '../lib/time'
import { Button } from './Button'
import { Dialog } from './Dialog'
import { TextField } from './TextField'

const quick: [string, Time][] = [['Morning', '09:00'], ['Noon', '12:00'], ['Afternoon', '15:00'], ['Evening', '19:00']]

export function TimeDialog({ task, onClose }: { task: Task; onClose: () => void }) {
  const form = useId()
  const [time, set] = useState(task.time ?? '')
  const [error, setError] = useState<string>()
  const choose = (t: Time | null) => {
    onClose()
    void setTime(task, t)
  }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (time) choose(time)
    else setError('Pick a time first.')
  }
  return (
    <Dialog
      title={`Time for ${task.title}`} onClose={onClose}
      actions={
        <>
          {task.time && <Button variant="quiet" onClick={() => choose(null)}>Remove time</Button>}
          <Button variant="primary" type="submit" form={form}>{time ? `Set ${formatTime(time)}` : 'Set time'}</Button>
        </>
      }
    >
      <div className="ds-actions">
        {quick.map(([name, t]) => <Button key={t} onClick={() => choose(t)}>{name}, {formatTime(t)}</Button>)}
      </div>
      <form id={form} onSubmit={submit}>
        <TextField label="Another time" type="time" value={time} error={error} onChange={(e) => { set(e.target.value); setError(undefined) }} />
      </form>
    </Dialog>
  )
}
