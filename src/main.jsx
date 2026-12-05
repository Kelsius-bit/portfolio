import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { useReveal, useScrollState } from './hooks/useScroll'

import './styles/tokens.css'
import './styles/base.css'
import './styles/nav.css'
import './styles/hero.css'
import './styles/about.css'
import './styles/projects.css'
import './styles/media.css'
import './styles/contact.css'
import './styles/ui.css'

const SECTIONS = ['top', 'about', 'work', 'contact']

function Root() {
  const { progress, solid, active, onDark, scrolled } = useScrollState(SECTIONS)

  useReveal([])

  return (
    <App progress={progress} solid={solid} active={active} onDark={onDark} scrolled={scrolled} />
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
)
