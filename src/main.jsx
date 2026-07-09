// ===========================
// main.jsx — React Entry Point
// ===========================
//
// WHY THIS FILE EXISTS:
// This is the starting point of our React application.
// It takes the root React component (App) and mounts it
// into the DOM element with id="root" in index.html.
//
// WHAT IT DOES:
// 1. Imports React and ReactDOM
// 2. Imports our global CSS (Tailwind + custom styles)
// 3. Renders our App component into the DOM
//
// HOW IT WORKS:
// React.createRoot() creates a React root attached to a DOM element.
// root.render() tells React to render our component tree into that root.
// StrictMode wraps the app in development checks (double-renders to catch bugs).

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'  // Global styles (Tailwind + Netflix theme)
import App from './App.jsx'

// Find the <div id="root"> in index.html and render our React app into it
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
