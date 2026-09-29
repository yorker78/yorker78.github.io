import { useState } from 'react'
import { href, type Page } from '../utils/route'

const NAV_ITEMS: { page: Page; icon: string; label: string }[] = [
    { page: 'about', icon: 'person', label: 'About' },
    { page: 'projects', icon: 'deployed_code', label: 'Projects' },
    { page: 'work', icon: 'work', label: 'Work Experience' },
    { page: 'resume', icon: 'article', label: 'Resume' },
]

interface NavRailProps {
    activePage: Page
    mode: string | Promise<IBeerCssTheme> | undefined
    setMode: (mode: string) => void
}

const NavRail = (props: NavRailProps) => {
    const { activePage, mode, setMode } = props
    const [expanded, setExpanded] = useState(false)
    const [navClass, setNavClass] = useState('m l left')
    const [menuIcon, setMenuIcon] = useState('menu')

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

    const navLinks = NAV_ITEMS.map((item) => (
        <a
            key={item.page}
            className={activePage === item.page ? 'active' : ''}
            href={href(item.page)}
            aria-current={activePage === item.page ? 'page' : undefined}>
            <i aria-hidden>{item.icon}</i>
            <span>{item.label}</span>
        </a>
    ))

    const themeButton = (
        <button
            className='extra circle transparent'
            aria-label='Change color theme'
            onClick={() => {
                handleChangeTheme()
            }}>
            <i aria-hidden>{themeIcon}</i>
        </button>
    )

    return (
        <>
            <nav className='s bottom'>
                <header>{themeButton}</header>
                {navLinks}
            </nav>
            <nav className={navClass}>
                <header>
                    <button
                        className='extra circle transparent'
                        aria-label={expanded ? 'Collapse menu' : 'Expand menu'}
                        onClick={handleExpand}>
                        <i aria-hidden>{menuIcon}</i>
                    </button>
                    {themeButton}
                </header>
                {navLinks}
            </nav>
        </>
    )
}

export default NavRail
