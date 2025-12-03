import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Create root and render main App component
ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode helps detect potential issues during development
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
