
import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import Wizard from './wizard/Wizard'

// Global styles
import './styles.css'

// Optional: keep old pages if you want (commented for clarity)
// import App from './pages/App'
// import Assessment from './pages/Assessment'
// import Learning from './pages/Learning'
// import Simulation from './pages/Simulation'
// import Certification from './pages/Certification'

const router = createBrowserRouter([
  // Make wizard the default entry
  { path: '/', element: <Navigate to="/wizard" replace /> },
  { path: '/wizard', element: <Wizard /> },

  // If you want to keep the individual pages callable:
//   { path: '/assessment', element: <Assessment /> },
//   { path: '/learning', element: <Learning /> },
//   { path: '/simulation', element: <Simulation /> },
//   { path: '/cert', element: <Certification /> },
//   { path: '/home', element: <App /> },
])

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
