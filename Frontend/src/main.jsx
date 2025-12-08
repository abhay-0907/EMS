import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { AuthProvider } from './contexts/AuthContext.jsx'
import { EventProvider } from './contexts/EventContext.jsx'
import { ToastContainer } from 'react-toastify';
createRoot(document.getElementById('root')).render(
  <StrictMode>

    <AuthProvider>

      <EventProvider>
        
        <BrowserRouter>
        
          <App />
        
          <ToastContainer />
        
        </BrowserRouter>
      
      </EventProvider>
    
    </AuthProvider>
  
  </StrictMode>,
)
