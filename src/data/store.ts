import { openDB, type IDBPDatabase } from 'idb'
import { defaults } from './defaults'
import type { Data, StoreName } from './types'

const NAME = 'notebook'
const VERSION = 1
const STORES: StoreName[] = ['areas', 'lists', 'tasks', 'days']

type Item<S extends StoreName> = Data[S][number]
export type Change = {
  [S in StoreName]: { store: S; put: Item<S> } | { store: S; remove: string }
}[StoreName]

/** Everything is held in memory for rendering and written to IndexedDB on each change. */
export function createStore() {
  let data: Data = { areas: [], lists: [], tasks: [], days: [] }
  let db: IDBPDatabase
  let opening: Promise<void> | undefined
  const listeners = new Set<() => void>()

  const set = (next: Data) => {
    data = next
    listeners.forEach((l) => l())
  }

  async function open() {
    db = await openDB(NAME, VERSION, {
      upgrade(db, from, _to, tx) {
        if (from < 1) {
          STORES.forEach((s) => db.createObjectStore(s, { keyPath: 'id' }))
          // Same transaction as creation, so the defaults are added exactly once.
          const first = defaults()
          first.areas.forEach((a) => tx.objectStore('areas').put(a))
          first.lists.forEach((l) => tx.objectStore('lists').put(l))
        }
      },
      // Let a newer version of the app in another tab upgrade.
      blocking: () => db.close(),
    })
    const [areas, lists, tasks, days] = await Promise.all(STORES.map((s) => db.getAll(s)))
    set({ areas, lists, tasks, days } as Data)
  }

  function inverse(c: Change): Change {
    const id = 'put' in c ? c.put.id : c.remove
    const before = data[c.store].find((x) => x.id === id)
    return (before ? { store: c.store, put: before } : { store: c.store, remove: id }) as Change
  }

  /**
   * Save changes together. They show at once; if saving fails they are taken back and this throws.
   * Resolves to a function that undoes them.
   */
  async function save(...changes: Change[]): Promise<() => Promise<unknown>> {
    const before: Change[] = []
    let next = data
    for (const c of changes) {
      before.unshift(inverse(c))
      const id = 'put' in c ? c.put.id : c.remove
      const items = next[c.store] as { id: string }[]
      const exists = items.some((x) => x.id === id)
      const updated =
        'remove' in c
          ? items.filter((x) => x.id !== id)
          : exists
            ? items.map((x) => (x.id === id ? c.put : x))
            : [...items, c.put]
      next = { ...next, [c.store]: updated }
    }
    set(next)
    try {
      const tx = db.transaction(STORES, 'readwrite')
      try {
        for (const c of changes) {
          const table = tx.objectStore(c.store)
          const write = 'put' in c ? table.put(c.put) : table.delete(c.remove)
          // tx.done reports the failure for all of them.
          write.catch(() => {})
        }
      } catch (error) {
        // All or nothing: don't keep the changes that came before the bad one.
        tx.done.catch(() => {})
        tx.abort()
        throw error
      }
      await tx.done
    } catch (error) {
      const [areas, lists, tasks, days] = await Promise.all(STORES.map((s) => db.getAll(s)))
      set({ areas, lists, tasks, days } as Data)
      throw error
    }
    return () => save(...before)
  }

  return {
    load: () => (opening ??= open()),
    save,
    get: () => data,
    subscribe: (l: () => void) => {
      listeners.add(l)
      return () => void listeners.delete(l)
    },
    close: () => db.close(),
  }
}

export const store = createStore()
