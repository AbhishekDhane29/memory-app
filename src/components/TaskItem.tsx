import { toggleTask } from '../data/actions'
import type { Task } from '../data/types'
import { setUI, titleId, useUI } from '../data/ui'
import { useData } from '../data/useData'
import { useNow } from '../lib/useNow'
import { TaskRow } from './TaskRow'

/** A saved task, wired up. */
export function TaskItem({ task, detail, hideList }: { task: Task; detail?: string; hideList?: boolean }) {
  const { lists } = useData()
  const { newId } = useUI()
  const { today, time } = useNow()
  const past = !!task.time && !task.doneAt && !!task.when && (task.when < today || (task.when === today && task.time < time))
  return (
    <TaskRow
      titleId={titleId(task.id)} title={task.title} detail={detail} time={task.time} past={past}
      list={hideList ? undefined : lists.find((l) => l.id === task.listId)?.name}
      done={!!task.doneAt} isNew={task.id === newId && !task.doneAt}
      onToggle={() => void toggleTask(task)}
      onOpen={() => setUI({ dialog: { kind: 'edit', id: task.id } })}
      onTimeClick={() => setUI({ dialog: { kind: 'time', id: task.id } })}
    />
  )
}
