/* global __SHOW_FULL_SITE__ */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// __SHOW_FULL_SITE__ is set in vite.config.js. When it is false the full site
// is left out of the build entirely, so visitors cannot reach any of it.
const { default: Page } = __SHOW_FULL_SITE__
  ? await import('./App.jsx')
  : await import('./pages/UpdateInProgress.jsx')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
