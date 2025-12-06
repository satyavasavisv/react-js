import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import MessageContext from './Context/Context.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <MessageContext/>

  </StrictMode>,
)
