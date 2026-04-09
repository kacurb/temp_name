import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider, initializeAdmin } from './context/AuthContext'
import { PlacesProvider } from './context/PlacesContext'
import './index.css'
import App from './App.jsx'

initializeAdmin();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <PlacesProvider>
          <App />
        </PlacesProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
