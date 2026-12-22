import { saveBackup } from '../data/actions'
import { backupDue, setBackupTimes, useBackupTimes } from '../data/backup'
import type { Task } from '../data/types'
import { useNow } from '../lib/useNow'
import { Button } from './Button'
import { Nudge } from './Messages'

/** At most once a week. */
export function BackupNudge({ tasks }: { tasks: Task[] }) {
  useNow() // look again as time passes
  const times = useBackupTimes()
  if (!backupDue(tasks, times, Date.now())) return null
  return (
    <div className="ds-tray">
      <Nudge
        actions={
          <>
            <Button small onClick={saveBackup}>Save a backup</Button>
            <Button small variant="quiet" onClick={() => setBackupTimes({ snoozedAt: Date.now() })}>Not now</Button>
          </>
        }
      >
        {times.savedAt ? 'It’s been over a week since your last backup' : 'You don’t have a backup yet'}
      </Nudge>
    </div>
  )
}
