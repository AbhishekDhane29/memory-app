import { useRef, useState, type ChangeEvent } from 'react'
import { restore, saveBackup } from '../data/actions'
import { readBackup, useBackupTimes, type Backup } from '../data/backup'
import { dayName, toDay } from '../lib/days'
import { isOpen } from '../lib/tasks'
import { useNow } from '../lib/useNow'
import { Button } from './Button'
import { Dialog } from './Dialog'
import { Icon } from './Icon'

const inSentence = (day: string) => day.replace(/^(Today|Yesterday)$/, (d) => d.toLowerCase())
const count = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`

export function BackupDialog({ onClose }: { onClose: () => void }) {
  const { today } = useNow()
  const { savedAt } = useBackupTimes()
  const picker = useRef<HTMLInputElement>(null)
  const [chosen, setChosen] = useState<Backup>()
  const [error, setError] = useState<string>()
  const dayOf = (time: number) => inSentence(dayName(toDay(new Date(time)), today))

  async function pick(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = '' // so the same file can be picked again
    if (!file) return
    try {
      setChosen(readBackup(await file.text()))
      setError(undefined)
    } catch (error) {
      setError((error as Error).message)
    }
  }

  if (chosen) {
    const { tasks, lists } = chosen.data
    return (
      <Dialog
        key="restore" title="Use this backup?" onClose={onClose}
        actions={
          <>
            <Button variant="quiet" onClick={() => setChosen(undefined)}>Go back</Button>
            <Button variant="primary" onClick={() => { onClose(); void restore(chosen, dayOf(chosen.savedAt)) }}>Use this backup</Button>
          </>
        }
      >
        <div className="app-dialog-text">
          <p className="ds-text">
            It’s from <strong>{dayOf(chosen.savedAt)}</strong> and has {count(tasks.filter(isOpen).length, 'open task')} and {count(lists.length, 'list')}.
          </p>
          <p className="ds-text">It replaces everything that’s here now. You can undo it right after.</p>
        </div>
      </Dialog>
    )
  }

  return (
    <Dialog
      key="backup" title="Backup" onClose={onClose}
      actions={
        <>
          <Button variant="quiet" onClick={() => picker.current!.click()}>Use a backup file</Button>
          <Button variant="primary" icon="download" onClick={() => { onClose(); saveBackup() }}>Save a backup</Button>
        </>
      }
    >
      <div className="app-dialog-text">
        <p className="ds-text">Your notebook is kept only in this browser. A backup is a file with everything in it, so you can get it back or move it to another computer.</p>
        <p className="ds-meta">{savedAt ? `Last backup: ${dayOf(savedAt)}` : 'No backup yet'}</p>
        <div role="alert">{error && <p className="ds-error"><Icon name="error" small />{error}</p>}</div>
      </div>
      <input ref={picker} type="file" accept=".json,application/json" hidden onChange={(e) => void pick(e)} />
    </Dialog>
  )
}
