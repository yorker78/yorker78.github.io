import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// BeerCSS has to load before App, whose colors.css overrides BeerCSS's
// default theme
import 'beercss'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <App />
    </StrictMode>
)
