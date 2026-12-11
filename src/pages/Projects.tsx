import { useEffect, useRef, useState } from 'react'
import SkillFilter from '../components/SkillFilter'
import skills from '../assets/data/skills.json'
import Project from '../components/Project'
import { projects, type LoadedProject } from '../utils/loadProjects'
import { navigate } from '../utils/route'

interface ProjectsProps {
    active: boolean
    // the project opened from the grid, from #/projects/<slug>
    slug?: string
}

export interface SkillData {
    name: string
    className: string
}

export type ProjectData = LoadedProject

// Only skills some published project uses, so a cut project or a draft
// doesn't leave a filter chip that matches nothing. skills.json also keeps
// dark-mode flags for icons on the Work page.
const usedSkills = new Set(
    projects.flatMap((project) => project.skills.map((skill) => skill.name))
)
const filterSkills = skills.filter((skill) => usedSkills.has(skill.name))

// The grid opens on the first few projects (file order); the rest sit behind
// "Show more projects". A skill filter always shows every match.
const FEATURED = 6

const Projects = (props: ProjectsProps) => {
    const { active, slug } = props

    const [activeSkills, setActiveSkills] = useState<ReadonlySet<string>>(
        new Set()
    )
    // an unknown slug falls back to the grid
    const selected = projects.find((project) => project.slug === slug)
    const tucked = (project?: LoadedProject) =>
        !!project && projects.indexOf(project) >= FEATURED
    const [showAll, setShowAll] = useState(tucked(selected))
    // a link straight to a tucked-away project: keep its card in the grid,
    // so closing it scrolls back to that card (state adjusted during render,
    // React's pattern for state that follows a prop)
    const [opened, setOpened] = useState(selected)
    if (selected !== opened) {
        setOpened(selected)
        if (tucked(selected)) setShowAll(true)
    }

    // Opening a project scrolls to it, past the skill filter (several
    // screens tall on a phone); closing it scrolls the grid back to the card
    // it was opened from. Both use the same element id.
    const lastSelected = useRef<string | undefined>(undefined)
    useEffect(() => {
        if (!active) return
        if (selected) {
            document
                .getElementById(`project-${selected.slug}`)
                ?.scrollIntoView({ block: 'start' })
            lastSelected.current = selected.slug
        } else if (lastSelected.current) {
            document
                .getElementById(`project-${lastSelected.current}`)
                ?.scrollIntoView({ block: 'center' })
            lastSelected.current = undefined
        }
    }, [active, selected])

    const toggleSkill = (skillName: string) => {
        setActiveSkills((previous) => {
            const next = new Set(previous)
            if (next.has(skillName)) {
                next.delete(skillName)
            } else {
                next.add(skillName)
            }
            return next
        })
        // filtering from an open project goes back to the filtered grid
        if (selected) {
            navigate('projects')
        }
    }

    const setSkills = (skillNames: readonly string[], on: boolean) => {
        setActiveSkills((previous) => {
            const next = new Set(previous)
            for (const name of skillNames) {
                if (on) next.add(name)
                else next.delete(name)
            }
            return next
        })
        if (selected) {
            navigate('projects')
        }
    }

    const visibleProjects =
        activeSkills.size === 0
            ? projects
            : projects.filter((project) =>
                  project.skills.some((skill) => activeSkills.has(skill.name))
              )

    const shownProjects =
        showAll || activeSkills.size > 0
            ? visibleProjects
            : visibleProjects.slice(0, FEATURED)

    const className = active ? 'page active' : 'page'

    return (
        <div className={className} id='projects-page'>
            <h1 className='s center-align'>Projects</h1>
            <h1 className='m l'>Projects</h1>
            {/* A button rather than an #id link: the URL hash is the router.
                Hidden until it has keyboard focus. */}
            <button
                className='skip-link'
                onClick={() => {
                    document
                        .querySelector<HTMLElement>('#projects-grid a')
                        ?.focus()
                }}>
                Skip to projects
            </button>
            <SkillFilter
                skills={filterSkills}
                activeSkills={activeSkills}
                onToggleSkill={toggleSkill}
                onSetSkills={setSkills}
            />
            <div className='grid' id='projects-grid'>
                {selected ? (
                    <Project
                        project={selected}
                        expanded
                        activeSkills={activeSkills}
                        onToggleSkill={toggleSkill}
                    />
                ) : (
                    shownProjects.map((project) => (
                        <Project
                            key={project.slug}
                            project={project}
                            expanded={false}
                            activeSkills={activeSkills}
                            onToggleSkill={toggleSkill}
                        />
                    ))
                )}
            </div>
            {!selected && activeSkills.size === 0 && (
                <nav className='center-align'>
                    <button
                        className='button border'
                        aria-expanded={showAll}
                        onClick={() => {
                            setShowAll(!showAll)
                        }}>
                        <i aria-hidden>
                            {showAll ? 'expand_less' : 'expand_more'}
                        </i>
                        <span>
                            {showAll
                                ? 'Show fewer projects'
                                : `Show more projects (${projects.length - FEATURED})`}
                        </span>
                    </button>
                </nav>
            )}
        </div>
    )
}

export default Projects
