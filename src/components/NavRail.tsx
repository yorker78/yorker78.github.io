import { useState } from 'react'

interface NavRailProps {
    activePage: string
    setActivePage: (page: string) => void
    mode: string | Promise<IBeerCssTheme> | undefined
    setMode: (mode: string) => void
}

const NavRail = (props: NavRailProps) => {
    const { activePage, setActivePage, mode, setMode } = props
    const [expanded, setExpanded] = useState(false)
    const [navClass, setNavClass] = useState('m l left')
    const [menuIcon, setMenuIcon] = useState('menu')

    const aboutActive = activePage === 'about' ? 'active' : ''
    const projectsActive = activePage === 'projects' ? 'active' : ''
    const workActive = activePage === 'work' ? 'active' : ''
    const resumeActive = activePage === 'resume' ? 'active' : ''

    const handleExpand = () => {
        const medClass = expanded ? 'm l left' : 'm l left max'
        const mIcon = expanded ? 'menu' : 'menu_open'

        setNavClass(medClass)
        setMenuIcon(mIcon)
        setExpanded(!expanded)
    }

    let themeIcon = ''

    if (mode === 'auto') {
        themeIcon = 'routine'
    } else if (mode === 'dark') {
        themeIcon = 'light_mode'
    } else if (mode === 'light') {
        themeIcon = 'dark_mode'
    }

    const handleChangeTheme = () => {
        if (mode === 'auto') {
            if (ui('mode') === 'dark') {
                ui('mode', 'light')
                setMode('light')
            } else {
                ui('mode', 'dark')
                setMode('dark')
            }
        } else if (mode === 'light') {
            ui('mode', 'dark')
            setMode('dark')
        } else if (mode === 'dark') {
            ui('mode', 'auto')
            setMode('auto')
        }
    }

    return (
        <>
            <nav className='s bottom'>
                <header>
                    <button
                        className='extra circle transparent'
                        onClick={() => {
                            handleChangeTheme()
                        }}>
                        <i>{themeIcon}</i>
                    </button>
                </header>
                <a
                    className={aboutActive}
                    onClick={() => {
                        setActivePage('about')
                    }}>
                    <i>person</i>
                    <span>About</span>
                </a>
                <a
                    className={projectsActive}
                    onClick={() => {
                        setActivePage('projects')
                    }}>
                    <i>deployed_code</i>
                    <span>Projects</span>
                </a>
                <a
                    className={workActive}
                    onClick={() => {
                        setActivePage('work')
                    }}>
                    <i>work</i>
                    <span>Work Experience</span>
                </a>
                <a
                    className={resumeActive}
                    onClick={() => {
                        setActivePage('resume')
                    }}>
                    <i>article</i>
                    <span>Resume</span>
                </a>
            </nav>
            <nav className={navClass}>
                <header>
                    <button
                        className='extra circle transparent'
                        onClick={handleExpand}>
                        <i>{menuIcon}</i>
                    </button>
                    <button
                        className='extra circle transparent'
                        onClick={() => {
                            handleChangeTheme()
                        }}>
                        <i>{themeIcon}</i>
                    </button>
                </header>
                <a
                    className={aboutActive}
                    onClick={() => {
                        setActivePage('about')
                    }}>
                    <i>person</i>
                    <span>About</span>
                </a>
                <a
                    className={projectsActive}
                    onClick={() => {
                        setActivePage('projects')
                    }}>
                    <i>deployed_code</i>
                    <span>Projects</span>
                </a>
                <a
                    className={workActive}
                    onClick={() => {
                        setActivePage('work')
                    }}>
                    <i>work</i>
                    <span>Work Experience</span>
                </a>
                <a
                    className={resumeActive}
                    onClick={() => {
                        setActivePage('resume')
                    }}>
                    <i>article</i>
                    <span>Resume</span>
                </a>
            </nav>
        </>
    )
}

export default NavRail
