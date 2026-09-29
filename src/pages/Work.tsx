import { useEffect, useRef } from 'react'
import WorkExperience from '../components/WorkExperience'
import { jobs } from '../utils/loadWork'

interface WorkProps {
    active: boolean
    // the job opened from the grid, from #/work/<slug>
    slug?: string
}

const Work = (props: WorkProps) => {
    const { active, slug } = props

    // an unknown slug falls back to the grid
    const selected = jobs.find((job) => job.slug === slug)

    // same scrolling as the projects page
    const lastSelected = useRef<string | undefined>(undefined)
    useEffect(() => {
        if (!active) return
        if (selected) {
            window.scrollTo(0, 0)
            lastSelected.current = selected.slug
        } else if (lastSelected.current) {
            document
                .getElementById(`work-${lastSelected.current}`)
                ?.scrollIntoView({ block: 'center' })
            lastSelected.current = undefined
        }
    }, [active, selected])

    const className = active ? 'page active' : 'page'

    return (
        <div className={className} id='work-page'>
            <h1 className='s center-align'>Work Experience</h1>
            <h1 className='m l'>Work Experience</h1>
            <div className='grid'>
                {selected ? (
                    <WorkExperience experience={selected} expanded />
                ) : (
                    jobs.map((job) => (
                        <WorkExperience
                            key={job.slug}
                            experience={job}
                            expanded={false}
                        />
                    ))
                )}
            </div>
        </div>
    )
}

export default Work
