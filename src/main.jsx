import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { startHomepageAtHero } from './navigation/sectionHistory.js'

if (typeof document !== 'undefined') {
  document.documentElement.classList.add('js');
}

startHomepageAtHero()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
