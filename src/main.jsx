import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import theme from './theme/theme'
import {BrowserRouter} from 'react-router-dom'
import {ThemeProvider,CssBaseline} from "@mui/material"

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <BrowserRouter>
      <ThemeProvider theme = {theme}>
        <CssBaseline />
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);

