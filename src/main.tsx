//tells react where to render the app and what to render

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AuthProvider } from './context/AuthContext'

createRoot(document.getElementById('root')!).render(
 //enables additional checks and warnings durinf development
 <StrictMode>    
    <AuthProvider >
      <App /> 
    </AuthProvider>
  </StrictMode>,
)
