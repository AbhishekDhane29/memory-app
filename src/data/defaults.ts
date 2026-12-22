import type { Area, List, ListKind } from './types'

const start: [area: string, lists: [name: string, kind: ListKind][]][] = [
  ['Side projects', [['Portfolio', 'tasks']]],
  ['Home', [['Groceries', 'checklist'], ['House', 'tasks']]],
  ['People', [['Friends and family', 'tasks']]],
  ['Growth', [['Skills', 'tasks']]],
  ['Job hunt', [['Applications', 'pipeline']]],
  ['Travel', [['Trips', 'tasks']]],
]

/** What a brand new notebook starts with. */
export function defaults(): { areas: Area[]; lists: List[] } {
  const areas: Area[] = []
  const lists: List[] = []
  start.forEach(([name, items], order) => {
    const area = { id: crypto.randomUUID(), name, order }
    areas.push(area)
    items.forEach(([name, kind], order) =>
      lists.push({ id: crypto.randomUUID(), areaId: area.id, name, kind, order }),
    )
  })
  return { areas, lists }
}
