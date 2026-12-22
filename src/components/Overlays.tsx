import { useEffect, useRef, useState } from 'react'
import { say, setUI, useUI, type Message } from '../data/ui'
import { useData } from '../data/useData'
import { BackupDialog } from './BackupDialog'
import { Button } from './Button'
import { Toast, ToastArea } from './Messages'
import { TaskDialog } from './TaskDialog'
import { TimeDialog } from './TimeDialog'

const close = () => setUI({ dialog: null })

function CurrentMessage({ message }: { message: Message }) {
  const [held, setHeld] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (held) return
    const timer = setTimeout(() => setUI({ message: null }), 8000)
    return () => clearTimeout(timer)
  }, [held])
  const { undo, show } = message
  return (
    <div
      ref={box} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(!!box.current?.contains(document.activeElement))}
      onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}
    >
      <Toast
        actions={
          <>
            {show && show !== location.hash && !(show === '#/today' && !location.hash) && (
              <Button small onClick={() => { location.hash = show; setUI({ message: null }) }}>Show me</Button>
            )}
            {undo && (
              <Button
                small variant="quiet"
                onClick={() => {
                  setUI({ message: null })
                  undo().catch(() => say({ text: 'That couldn’t be undone.' }))
                }}
              >Undo</Button>
            )}
          </>
        }
      >
        {message.text}{message.about && <strong>{message.about}</strong>}{message.after}
      </Toast>
    </div>
  )
}

/** The one dialog and one message that can be on screen. */
export function Overlays() {
  const { dialog, message } = useUI()
  const { tasks } = useData()
  const task = dialog && 'id' in dialog ? tasks.find((t) => t.id === dialog.id) : undefined
  return (
    <>
      {dialog?.kind === 'add' && <TaskDialog onClose={close} />}
      {dialog?.kind === 'backup' && <BackupDialog onClose={close} />}
      {dialog?.kind === 'edit' && task && <TaskDialog key={task.id} task={task} onClose={close} />}
      {dialog?.kind === 'time' && task && <TimeDialog key={task.id} task={task} onClose={close} />}
      <ToastArea>{message && <CurrentMessage key={message.key} message={message} />}</ToastArea>
    </>
  )
}
