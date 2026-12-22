import { useState, type FormEvent } from 'react'
import { addTask } from '../data/actions'
import type { Task } from '../data/types'
import { whenName } from '../lib/days'
import { parse } from '../lib/parse'
import { formatTime } from '../lib/time'
import { useNow } from '../lib/useNow'
import { Button } from './Button'
import { TextField } from './TextField'

type Props = { placeholder: string; hint: string; when: Task['when']; listId?: string | null }

/** Type it, press Enter. Days and times in the words are picked up, and can be turned off. */
export function AddField({ placeholder, hint, when, listId = null }: Props) {
  const { today } = useNow()
  const [text, setText] = useState('')
  const [asWritten, setAsWritten] = useState(false)
  const words = text.trim()
  const found = parse(words, today)
  const understood = found.when !== undefined || found.time !== undefined
  const use = asWritten ? { title: words } : found
  const draft = {
    title: use.title, listId, time: use.time ?? null,
    // A time only makes sense on a day.
    when: use.when ?? (use.time && when === null ? today : when),
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!words) return
    if (await addTask(draft, today)) {
      setText('')
      setAsWritten(false)
    }
  }

  return (
    <form className="ds-field" onSubmit={submit}>
      <TextField
        label="Add a task" placeholder={placeholder} value={text} enterKeyHint="done"
        onChange={(e) => {
          setText(e.target.value)
          if (!e.target.value.trim()) setAsWritten(false)
        }}
      />
      <div className="ds-actions app-add-line">
        <p className="ds-meta" aria-live="polite">
          {!words ? hint : understood && !asWritten ? (
            <>“{draft.title}” for <span className="ds-found">{whenName(draft.when, today)}{draft.time && ` at ${formatTime(draft.time)}`}</span></>
          ) : `Goes on ${draft.when ? whenName(draft.when, today) : 'this list'}`}
        </p>
        {words && understood && (
          <Button small variant="quiet" onClick={() => setAsWritten(!asWritten)}>{asWritten ? 'Use the date' : 'Keep my words'}</Button>
        )}
        {words && <Button small type="submit">Add</Button>}
      </div>
    </form>
  )
}
