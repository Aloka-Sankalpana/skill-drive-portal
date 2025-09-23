import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';  // Bootstrap styles
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // Optional (JS components like modal, dropdown, etc.)
import 'bootstrap-icons/font/bootstrap-icons.css'   // Bootstrap Icons
import { BrowserRouter as Router } from "react-router-dom";



createRoot(document.getElementById('root')).render(
  <StrictMode>
   <Router>
    <App />
   </Router>
    
    
    
  </StrictMode>,
)
