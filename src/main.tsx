import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '../ds0-1/assets/ds0.1.css'
import './app.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { store } from './data/store'

const root = createRoot(document.getElementById('root')!)

store.load().then(
  () => root.render(<StrictMode><App /></StrictMode>),
  (error) => {
    console.error(error)
    root.render(
      <main className="ds-main">
        <h1 className="ds-page-title">Your notebook didn't open</h1>
        <p className="ds-text">This browser isn't letting the app save. Private windows often block it. Try a normal window, then reload.</p>
      </main>,
    )
  },
)
