import { useId, useState, type ReactNode } from 'react'
import { Icon } from './Icon'

type Props = {
  title: string
  count: number
  startOpen?: boolean
  action?: ReactNode
  /** TaskRow elements */
  children: ReactNode
}

/** A set of rows that can be collapsed. */
export function TaskGroup({ title, count, startOpen = true, action, children }: Props) {
  const id = useId()
  const [open, setOpen] = useState(startOpen)
  return (
    <section className="ds-tray">
      <div className="ds-group-head">
        <h2 className="ds-heading app-grow">
          <button type="button" className="ds-group-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
            <Icon name="chevron_right" className="ds-icon ds-chevron" />
            {title}
            <span className="ds-meta">{count}</span>
          </button>
        </h2>
        {action}
      </div>
      <ul className="app-rows" id={id} role="list" hidden={!open}>{children}</ul>
    </section>
  )
}
