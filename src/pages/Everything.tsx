import { TaskGroup } from '../components/TaskGroup'
import { TaskItem } from '../components/TaskItem'
import { useData } from '../data/useData'
import { whenName } from '../lib/days'
import { groups, isOpen } from '../lib/tasks'
import { useNow } from '../lib/useNow'

const titles = [
  ['unsorted', 'Not sorted yet'], ['earlier', 'From earlier'], ['today', 'Today'], ['tomorrow', 'Tomorrow'],
  ['week', 'Next 7 days'], ['later', 'Later'], ['undated', 'No date yet'], ['someday', 'Someday'],
] as const

export function Everything() {
  const { today } = useNow()
  const g = groups(useData().tasks, today)
  const shown = titles.filter(([key]) => g[key].length)
  return (
    <>
      <h1 className="ds-page-title" tabIndex={-1}>Everything</h1>
      {shown.map(([key, title]) => (
        <TaskGroup key={key} title={title} count={g[key].filter(isOpen).length}>
          {g[key].map((t) => (
            <TaskItem key={t.id} task={t} detail={['earlier', 'week', 'later'].includes(key) ? whenName(t.when, today) : undefined} />
          ))}
        </TaskGroup>
      ))}
      {!shown.length && <div className="ds-tray"><p className="ds-text app-empty">Nothing here yet.</p></div>}
    </>
  )
}
