import {createRoot} from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import App from './App'
import './styles/styles.css'
import './styles/theme.css'
import './styles/polish.css'
import './styles/premium.css'
createRoot(document.getElementById('root')).render(<BrowserRouter
  future={{
    v7_startTransition: true,
    v7_relativeSplatPath: true
  }}
><App/></BrowserRouter>)

