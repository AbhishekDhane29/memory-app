import { AddField } from '../components/AddField'
import { TaskItem } from '../components/TaskItem'
import type { List } from '../data/types'
import { useData } from '../data/useData'
import { whenName } from '../lib/days'
import { isCurrent, sorted } from '../lib/tasks'
import { useNow } from '../lib/useNow'

const examples = { tasks: 'Book tickets on Friday', checklist: 'Milk', pipeline: 'Design Engineer at Acme' }

export function ListPage({ list }: { list: List }) {
  const { today } = useNow()
  const tasks = sorted(useData().tasks.filter((t) => t.listId === list.id && isCurrent(t, today)))
  return (
    <>
      <h1 className="ds-page-title" tabIndex={-1}>{list.name}</h1>
      <AddField key={list.id} placeholder={examples[list.kind]} hint="Goes on this list. Mention a day if it has one." when={null} listId={list.id} />
      {tasks.length ? (
        <ul className="ds-tray" role="list">
          {tasks.map((t) => <TaskItem key={t.id} task={t} hideList detail={t.when ? whenName(t.when, today) : undefined} />)}
        </ul>
      ) : <div className="ds-tray"><p className="ds-text app-empty">Nothing here yet.</p></div>}
    </>
  )
}
