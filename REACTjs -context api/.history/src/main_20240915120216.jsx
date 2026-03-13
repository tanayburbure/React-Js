import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import context from './context/context.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <context>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </context>
)
