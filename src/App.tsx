import { useEffect } from 'react'
import { Overlays } from './components/Overlays'
import { Sidebar } from './components/Sidebar'
import { useData } from './data/useData'
import { useRoute } from './lib/route'
import { Components } from './pages/Components'
import { Everything } from './pages/Everything'
import { ListPage } from './pages/ListPage'
import { Today } from './pages/Today'

function Empty({ title, text }: { title: string; text: string }) {
  return (
    <>
      <h1 className="ds-page-title" tabIndex={-1}>{title}</h1>
      <div className="ds-tray"><p className="ds-text app-empty">{text}</p></div>
    </>
  )
}

export function App() {
  const route = useRoute()
  const { lists } = useData()
  const list = route.page === 'list' ? lists.find((l) => l.id === route.id) : undefined
  const [title, page] =
    route.page === 'today' ? ['Today', <Today />]
    : route.page === 'everything' ? ['Everything', <Everything />]
    : route.page === 'logbook' ? ['Logbook', <Empty title="Logbook" text="Days you close out will show up here." />]
    : route.page === 'components' ? ['Components', <Components />]
    : list ? [list.name, <ListPage list={list} />]
    : ['List not found', <Empty title="List not found" text="It may have been removed." />]

  useEffect(() => void (document.title = title), [title])

  return (
    <>
      <div className="ds-shell">
        <Sidebar route={route} />
        <main className="ds-main">{page}</main>
      </div>
      <Overlays />
    </>
  )
}
