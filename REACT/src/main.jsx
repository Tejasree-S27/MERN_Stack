import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import JSX from './Forms.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <JSX />
  </StrictMode>,
)
