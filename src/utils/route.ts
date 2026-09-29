import { useSyncExternalStore } from 'react'

export type Page = 'about' | 'projects' | 'work' | 'resume'

export interface Route {
    page: Page
    // a project or job opened from its page's grid
    slug?: string
}

const PAGES: readonly Page[] = ['about', 'projects', 'work', 'resume']

/** "On-Disk B-Tree" -> "on-disk-b-tree" */
export const slugify = (text: string): string =>
    text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')

/**
 * Routes live in the URL hash (#/projects/on-disk-b-tree) so they work on
 * GitHub Pages, which can't route real paths back to index.html.
 */
export const href = (page: Page, slug?: string): string =>
    slug ? `#/${page}/${slug}` : `#/${page}`

export const navigate = (page: Page, slug?: string) => {
    window.location.hash = href(page, slug)
}

const parse = (hash: string): Route => {
    const [page, slug] = hash.replace(/^#\/?/, '').split('/')
    if (!PAGES.includes(page as Page)) {
        return { page: 'about' }
    }
    return {
        page: page as Page,
        slug: slug ? decodeURIComponent(slug) : undefined,
    }
}

const subscribe = (onChange: () => void) => {
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
}

export const useRoute = (): Route =>
    parse(useSyncExternalStore(subscribe, () => window.location.hash))
