import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

export const APP_VERSION = '2026-12-18.4';
console.log(`[org-chart-creation] Version: ${APP_VERSION}`);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
