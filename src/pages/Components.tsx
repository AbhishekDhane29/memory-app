import { useState } from 'react'
import { Button, IconButton } from '../components/Button'
import { ChoiceChips } from '../components/ChoiceChips'
import { Dialog } from '../components/Dialog'
import { Nudge, Toast, ToastArea } from '../components/Messages'
import { TaskGroup } from '../components/TaskGroup'
import { TaskRow } from '../components/TaskRow'
import { TextField } from '../components/TextField'

const samples = [
  { title: 'Pay rent online', list: 'House', time: '10:00', past: true },
  { title: 'Haircut', list: 'House', time: '16:30' },
  { title: 'Write case study intro', list: 'Portfolio' },
  { title: 'Laundry', list: 'House', detail: '7 days since last time' },
  { title: 'Call Anna about the invoice', list: 'House', time: '15:00', isNew: true },
]
const days = ['Today', 'Tomorrow', 'This weekend', 'No date yet'].map((d) => ({ value: d, label: d }))

/** The app's real components with sample content. Nothing here is saved. */
export function Components() {
  const [done, setDone] = useState<string[]>([])
  const [selected, setSelected] = useState<string>()
  const [day, setDay] = useState('Tomorrow')
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState(false)
  const close = () => setOpen(false)
  const none = () => {}

  return (
    <>
      <h1 className="ds-page-title">Components</h1>
      <TaskGroup title="Task rows" count={samples.length} action={<Button small>Sort them</Button>}>
        {samples.map((s) => (
          <TaskRow
            key={s.title} {...s} done={done.includes(s.title)} selected={selected === s.title}
            onToggle={() => setDone(done.includes(s.title) ? done.filter((t) => t !== s.title) : [...done, s.title])}
            onOpen={() => setSelected(selected === s.title ? undefined : s.title)} onTimeClick={none}
          />
        ))}
      </TaskGroup>
      <div className="ds-actions">
        <Button variant="primary" icon="add" onClick={() => setOpen(true)}>Open dialog</Button>
        <Button onClick={() => setToast(true)}>Show message</Button>
        <Button variant="quiet">Skip for now</Button>
        <Button variant="danger" icon="delete">Delete list</Button>
        <Button disabled>Add</Button>
        <IconButton icon="search" label="Search" />
      </div>
      <TextField label="Add a task" placeholder="Dentist at 3" hint="Goes on Today unless you mention another day." />
      <TextField label="With an error" error="Write something first, then add it." />
      <TextField label="Journal" multiline placeholder="How did today go?" />
      <ChoiceChips legend="When?" options={days} value={day} onChange={setDay} />
      <div className="ds-tray">
        <Nudge actions={<><Button small>Move to today</Button><Button small variant="quiet">Let it go</Button></>}>
          From yesterday: <strong>Fix nav hover states</strong>
        </Nudge>
      </div>
      {open && <Dialog
        title="Add something" onClose={close}
        actions={<><Button variant="quiet" onClick={close}>Cancel</Button><Button variant="primary" onClick={close}>Add to {day}</Button></>}
      >
        <TextField label="What do you need to do?" placeholder="Call Anna tomorrow at 3" />
        <ChoiceChips legend="When?" options={days} value={day} onChange={setDay} />
      </Dialog>}
      <ToastArea>
        {toast && (
          <Toast actions={<Button small variant="quiet" onClick={() => setToast(false)}>Undo</Button>}>
            Added to <strong>Tomorrow</strong>
          </Toast>
        )}
      </ToastArea>
    </>
  )
}
