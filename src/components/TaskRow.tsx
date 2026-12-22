import { useId } from 'react'
import type { Time } from '../data/types'
import { formatTime } from '../lib/time'
import { Icon } from './Icon'

type Props = {
  /** Id for the title, so focus can return to it. */
  titleId?: string
  title: string
  list?: string
  time?: Time | null
  /** The time has gone by and the task isn't done. */
  past?: boolean
  detail?: string
  done?: boolean
  isNew?: boolean
  selected?: boolean
  onToggle: () => void
  onOpen: () => void
  onTimeClick: () => void
}

/** Always inside a `ds-tray` list. */
export function TaskRow({ titleId, title, list, time, past, detail, done = false, isNew, selected, onToggle, onOpen, onTimeClick }: Props) {
  const ownId = useId()
  const id = titleId ?? ownId
  const label = time && (past ? `was ${formatTime(time)}` : formatTime(time))
  return (
    <li className="ds-slot">
      <div className="ds-task">
        <label className="ds-hit">
          <input type="checkbox" className="ds-check" aria-labelledby={id} checked={done} onChange={onToggle} />
          <Icon name="check" className="ds-tick" />
        </label>
        {label && (
          <button type="button" className={past ? 'ds-pill is-past' : 'ds-pill'} aria-label={`${label}, change time for ${title}`} onClick={onTimeClick}>
            {label}
          </button>
        )}
        <button type="button" className="ds-task-title" id={id} aria-current={selected || undefined} onClick={onOpen}>
          {title}
          {detail && <span className="ds-task-detail">{detail}</span>}
        </button>
        <span className="ds-task-end">
          {!time && !done && (
            <button type="button" className="ds-pill is-add" aria-label={`Add time to ${title}`} onClick={onTimeClick}>
              <Icon name="add" small />Add time
            </button>
          )}
          {isNew && <span className="ds-tag">New</span>}
          {list && <span className="ds-task-list">{list}</span>}
        </span>
      </div>
    </li>
  )
}
