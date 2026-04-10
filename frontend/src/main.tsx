import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <main className="light text-foreground bg-[#ffffff] min-h-screen selection:bg-blue-500/30">
        <App />
      </main>
    </BrowserRouter>
  </React.StrictMode>,
)
