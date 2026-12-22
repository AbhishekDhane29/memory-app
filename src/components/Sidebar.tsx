import { useState } from 'react'
import { useData } from '../data/useData'
import { setUI } from '../data/ui'
import { href, type Route } from '../lib/route'
import { groups, isOpen } from '../lib/tasks'
import { useNow } from '../lib/useNow'
import { Button } from './Button'
import { Icon } from './Icon'

const pages = [
  { page: 'today', label: 'Today', icon: 'today' },
  { page: 'everything', label: 'Everything', icon: 'format_list_bulleted' },
  { page: 'logbook', label: 'Logbook', icon: 'menu_book' },
] as const

const byOrder = (a: { order: number }, b: { order: number }) => a.order - b.order

export function Sidebar({ route }: { route: Route }) {
  const { areas, lists, tasks } = useData()
  const { today } = useNow()
  const g = groups(tasks, today)
  const due = g.today.filter(isOpen).length
  const loose = g.unsorted.filter(isOpen).length
  const counts = { today: due ? `${due}` : '', everything: loose ? `${loose} not sorted` : '', logbook: '' }
  const [closed, setClosed] = useState<string[]>([])
  const [more, setMore] = useState(false)
  const current = (on: boolean) => (on ? 'page' : undefined)

  return (
    <nav className={more ? 'ds-tray ds-sidebar is-open' : 'ds-tray ds-sidebar'} aria-label="Main">
      <Button variant="primary" icon="add" onClick={() => setUI({ dialog: { kind: 'add' } })}>Add something</Button>
      <ul className="ds-nav" role="list">
        {pages.map((p) => (
          <li key={p.page}>
            <a className="ds-nav-item" href={href(p)} aria-current={current(route.page === p.page)}>
              <Icon name={p.icon} />{p.label}
              {counts[p.page] && <span className="ds-meta">{counts[p.page]}</span>}
            </a>
          </li>
        ))}
        <li className="ds-only-narrow">
          <button type="button" className="ds-nav-item" aria-expanded={more} aria-controls="areas" onClick={() => setMore(!more)}>
            <Icon name="chevron_right" className="ds-icon ds-chevron" />Areas and backup
          </button>
        </li>
      </ul>
      <div className="ds-sidebar-more" id="areas">
        <ul className="ds-nav" role="list" aria-label="Areas">
          {[...areas].sort(byOrder).map((area) => {
            const open = !closed.includes(area.id)
            return (
              <li key={area.id}>
                <button
                  type="button" className="ds-nav-item" aria-expanded={open} aria-controls={area.id}
                  onClick={() => setClosed(open ? [...closed, area.id] : closed.filter((id) => id !== area.id))}
                >
                  <Icon name="chevron_right" className="ds-icon ds-chevron" />{area.name}
                </button>
                <ul className="ds-nav" id={area.id} role="list" hidden={!open}>
                  {lists.filter((l) => l.areaId === area.id).sort(byOrder).map((list) => {
                    const count = tasks.filter((t) => t.listId === list.id && isOpen(t)).length
                    return (
                      <li key={list.id}>
                        <a
                          className="ds-nav-item is-sub" href={href({ page: 'list', id: list.id })}
                          aria-current={current(route.page === 'list' && route.id === list.id)}
                        >
                          {list.name}
                          {count > 0 && <span className="ds-meta">{count}</span>}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </li>
            )
          })}
        </ul>
        <button type="button" className="ds-nav-item" onClick={() => setUI({ dialog: { kind: 'backup' } })}>
          <Icon name="download" />Backup
        </button>
      </div>
    </nav>
  )
}
