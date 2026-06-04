import { HelmetProvider } from "react-helmet-async";
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './App'
import './index.css'

const queryClient = new QueryClient()

window.onerror = (msg) => {
  const root = document.getElementById('root')
  if (root) root.innerHTML = `<div style="color:red;font-size:24px;padding:20px;">Error: ${msg}</div>`
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <HelmetProvider><React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode></HelmetProvider>
)
