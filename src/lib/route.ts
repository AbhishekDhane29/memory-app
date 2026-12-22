import { useSyncExternalStore } from 'react'

export type Route = { page: 'today' | 'everything' | 'logbook' | 'components' } | { page: 'list'; id: string }

export const href = (r: Route) => (r.page === 'list' ? `#/list/${r.id}` : `#/${r.page}`)

export function parse(hash: string): Route {
  const [page, id] = hash.replace(/^#\//, '').split('/')
  if (page === 'list' && id) return { page, id }
  if (page === 'everything' || page === 'logbook' || page === 'components') return { page }
  return { page: 'today' }
}

const subscribe = (onChange: () => void) => {
  addEventListener('hashchange', onChange)
  return () => removeEventListener('hashchange', onChange)
}
export const useRoute = () => parse(useSyncExternalStore(subscribe, () => location.hash))
