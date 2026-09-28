import NavRail from './components/NavRail'
import About from './pages/About'
import Projects from './pages/Projects'
import Work from './pages/Work'
import Resume from './pages/Resume'
import { useState } from 'react'
import './assets/css/colors.css'
import './App.css'
import Footer from './components/Footer'

function App() {
    const mode = localStorage.getItem('mode')
    if (mode) {
        ui('mode', mode)
    }
    const page = localStorage.getItem('page')
    const [activePage, setActivePage] = useState(page ? page : 'about')
    const [themeMode, setThemeMode] = useState(mode ? mode : 'auto')

    const handleChangePage = (newPage: string) => {
        localStorage.setItem('page', newPage)
        setActivePage(newPage)
    }

    const handleChangeTheme = (newMode: string) => {
        localStorage.setItem('mode', newMode)
        setThemeMode(newMode)
    }

    return (
        <>
            <NavRail
                activePage={activePage}
                setActivePage={handleChangePage}
                mode={themeMode}
                setMode={handleChangeTheme}
            />
            <main className='responsive'>
                <About active={activePage === 'about'} />
                <Projects active={activePage === 'projects'} />
                <Work active={activePage === 'work'} />
                <Resume active={activePage === 'resume'} />
            </main>
            <Footer mode={themeMode} />
        </>
    )
}

export default App
