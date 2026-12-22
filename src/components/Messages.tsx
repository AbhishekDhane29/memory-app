import type { ReactNode } from 'react'

type Props = { children: ReactNode; actions: ReactNode }

/** A suggestion that can be ignored. Goes in a tray, above the lists. */
export function Nudge({ children, actions }: Props) {
  return (
    <div className="ds-raised ds-nudge">
      <p className="ds-text">{children}</p>
      <div className="ds-actions">{actions}</div>
    </div>
  )
}

/** What just happened, with Undo. Render it inside ToastArea. */
export function Toast({ children, actions }: Props) {
  return (
    <div className="ds-toast">
      <p className="ds-text">{children}</p>
      {actions}
    </div>
  )
}

/** Must stay on the page while empty, or screen readers miss the message. */
export function ToastArea({ children }: { children?: ReactNode }) {
  return <div className="app-toast-area" role="status">{children}</div>
}
