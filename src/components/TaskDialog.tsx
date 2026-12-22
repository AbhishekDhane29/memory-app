import { useId, useState, type FormEvent } from 'react'
import { addTask, deleteTask, editTask } from '../data/actions'
import type { Task } from '../data/types'
import { useData } from '../data/useData'
import { addDays, weekend, whenName } from '../lib/days'
import { parse } from '../lib/parse'
import { useNow } from '../lib/useNow'
import { Button } from './Button'
import { ChoiceChips } from './ChoiceChips'
import { Dialog } from './Dialog'
import { TextField } from './TextField'

// Closing the dialog by accident shouldn't lose what was typed.
let unfinished = ''

/** Add something, or change a task when one is given. */
export function TaskDialog({ task, onClose }: { task?: Task; onClose: () => void }) {
  const { today } = useNow()
  const { areas, lists } = useData()
  const form = useId()
  const [text, setText] = useState(task?.title ?? unfinished)
  // undefined = not chosen, so follow the words
  const [chosenWhen, setWhen] = useState<Task['when'] | undefined>(task?.when)
  const [chosenTime, setTime] = useState<Task['time'] | undefined>(task ? task.time : undefined)
  const [listId, setListId] = useState(task?.listId ?? null)
  const [picking, setPicking] = useState(false)
  const [error, setError] = useState<string>()

  const found = task ? { title: text.trim() } : parse(text, today)
  const time = chosenTime !== undefined ? chosenTime : found.time ?? null
  const when = chosenWhen !== undefined ? chosenWhen : found.when ?? (time ? today : null)

  const tomorrow = addDays(today, 1)
  const saturday = weekend(today)
  const days = [
    { value: today, label: 'Today' },
    { value: tomorrow, label: 'Tomorrow' },
    ...(saturday > tomorrow ? [{ value: saturday, label: 'This weekend' }] : []),
    { value: 'pick', label: 'Pick a day' },
    { value: 'someday', label: 'Someday' },
    { value: 'none', label: 'No date yet' },
  ]
  const day = picking ? 'pick' : when === null ? 'none' : days.some((d) => d.value === when) ? when : 'pick'
  const order = (id: string) => areas.find((a) => a.id === id)?.order ?? 0

  function chooseDay(value: string) {
    setPicking(value === 'pick')
    if (value !== 'pick') setWhen(value === 'none' ? null : value)
    else if (!when || when === 'someday') setWhen(tomorrow)
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!found.title) return setError('Write something first, then add it.')
    const draft = { title: found.title, when, time, listId }
    if (!(await (task ? editTask(task, draft) : addTask(draft, today)))) return
    if (!task) unfinished = ''
    onClose()
  }

  return (
    <Dialog
      title={task ? 'Change task' : 'Add something'} onClose={onClose}
      actions={
        <>
          {task
            ? <Button variant="quiet" onClick={() => { onClose(); void deleteTask(task) }}>Delete</Button>
            : <Button variant="quiet" onClick={() => { unfinished = ''; onClose() }}>Cancel</Button>}
          <Button variant="primary" type="submit" form={form}>
            {task ? 'Save changes' : when ? `Add to ${whenName(when, today)}` : 'Add without a date'}
          </Button>
        </>
      }
    >
      <form className="ds-stack" id={form} onSubmit={submit}>
        <TextField
          label="What do you need to do?" placeholder="Call Anna tomorrow at 3" value={text} error={error}
          hint={task ? undefined : 'Only this is needed. Say it the way you would out loud.'}
          onChange={(e) => {
            setText(e.target.value)
            setError(undefined)
            if (!task) unfinished = e.target.value
          }}
        />
        <ChoiceChips legend="When?" options={days} value={day} onChange={chooseDay} />
        {day === 'pick' && <TextField label="Day" type="date" value={when ?? ''} onChange={(e) => e.target.value && (setPicking(true), setWhen(e.target.value))} />}
        <TextField label="Time (optional)" type="time" value={time ?? ''} onChange={(e) => setTime(e.target.value || null)} />
        <ChoiceChips
          legend="Which list?" value={listId ?? ''} onChange={(id) => setListId(id || null)}
          options={[
            ...[...lists].sort((a, b) => order(a.areaId) - order(b.areaId) || a.order - b.order).map((l) => ({ value: l.id, label: l.name })),
            { value: '', label: 'Not sure' },
          ]}
        />
      </form>
    </Dialog>
  )
}
