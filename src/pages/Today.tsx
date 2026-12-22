import { AddField } from '../components/AddField'
import { BackupNudge } from '../components/BackupNudge'
import { CatchUp } from '../components/CatchUp'
import { TaskItem } from '../components/TaskItem'
import type { Task } from '../data/types'
import { useData } from '../data/useData'
import { toDate } from '../lib/days'
import { groups, isOpen } from '../lib/tasks'
import { useNow } from '../lib/useNow'

function Section({ title, tasks }: { title: string; tasks: Task[] }) {
  if (!tasks.length) return null
  return (
    <section className="app-section">
      <h2 className="ds-heading">{title}</h2>
      <ul className="ds-tray" role="list">{tasks.map((t) => <TaskItem key={t.id} task={t} />)}</ul>
    </section>
  )
}

export function Today() {
  const { today } = useNow()
  const { tasks } = useData()
  const g = groups(tasks, today)
  const left = g.earlier.filter(isOpen)
  const timed = g.today.filter((t) => t.time)
  const date = toDate(today).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })
  return (
    <>
      <header>
        <p className="ds-meta">{date}</p>
        <h1 className="ds-page-title" tabIndex={-1}>Today</h1>
      </header>
      <AddField placeholder="Dentist at 3" hint="Goes on Today unless you mention another day." when={today} />
      {left.length ? <CatchUp tasks={left} /> : <BackupNudge tasks={tasks} />}
      <Section title="At a set time" tasks={timed} />
      <Section title={timed.length ? 'Any time' : 'To do'} tasks={g.today.filter((t) => !t.time)} />
      {!g.today.length && <div className="ds-tray"><p className="ds-text app-empty">Nothing due today.</p></div>}
    </>
  )
}
