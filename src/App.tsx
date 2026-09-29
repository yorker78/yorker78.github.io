import NavRail from './components/NavRail'
import About from './pages/About'
import Projects from './pages/Projects'
import Work from './pages/Work'
import { projects } from './utils/loadProjects'
import { jobs } from './utils/loadWork'
import Resume from './pages/Resume'
import { useEffect, useRef, useState } from 'react'
import './assets/css/colors.css'
import './App.css'
import Footer from './components/Footer'
import { useRoute, type Route } from './utils/route'

const PAGE_TITLES = {
    about: 'Billy York',
    projects: 'Projects | Billy York',
    work: 'Work Experience | Billy York',
    resume: 'Resume | Billy York',
}

const titleFor = (route: Route): string => {
    const name =
        route.page === 'projects'
            ? projects.find((project) => project.slug === route.slug)?.name
            : route.page === 'work'
              ? jobs.find((job) => job.slug === route.slug)?.title
              : undefined
    return name ? `${name} | Billy York` : PAGE_TITLES[route.page]
}

function App() {
    const mode = localStorage.getItem('mode')
    if (mode) {
        ui('mode', mode)
    }
    const [themeMode, setThemeMode] = useState(mode ? mode : 'auto')
    const route = useRoute()

    const title = titleFor(route)
    useEffect(() => {
        document.title = title
    }, [title])

    // Switching pages starts at the top, unless the new URL names a project
    // or job, which Projects and Work scroll to themselves. Skipped on first
    // load, which already starts at the top.
    const previousPage = useRef(route.page)
    useEffect(() => {
        if (previousPage.current !== route.page) {
            if (!route.slug) {
                window.scrollTo(0, 0)
            }
            previousPage.current = route.page
        }
    }, [route.page, route.slug])

    const handleChangeTheme = (newMode: string) => {
        localStorage.setItem('mode', newMode)
        setThemeMode(newMode)
    }

    return (
        <>
            <NavRail
                activePage={route.page}
                mode={themeMode}
                setMode={handleChangeTheme}
            />
            <main className='responsive'>
                <About active={route.page === 'about'} />
                <Projects
                    active={route.page === 'projects'}
                    slug={route.slug}
                />
                <Work active={route.page === 'work'} slug={route.slug} />
                <Resume active={route.page === 'resume'} />
            </main>
            <Footer mode={themeMode} />
        </>
    )
}

export default App
