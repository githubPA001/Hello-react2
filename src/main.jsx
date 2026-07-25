import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
//import './index.css'
import ThemeApp from './ThemeApp.jsx';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import RouteTest from './routeTest.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <ThemeApp />
  </StrictMode>,
)
