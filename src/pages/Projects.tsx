import { useState } from 'react'
import SkillFilter from '../components/SkillFilter'
import skills from '../assets/data/skills.json'
import Project from '../components/Project'
import { loadProjects } from '../utils/loadProjects'
import type { ProjectSection } from '../utils/sections'

interface ProjectProps {
    active: boolean
}

export interface SkillData {
    name: string
    className: string
    active?: boolean
}

export interface ProjectData {
    name: string
    subtitle: string
    skills: SkillData[]
    context: string
    timeFrame: string
    teamSize: string
    role: string
    img: string
    linkText: string
    linkURL: string
    intro: string
    sections: ProjectSection[]
    active?: number
}

const projects: ProjectData[] = loadProjects()

const Projects = (props: ProjectProps) => {
    const { active } = props

    const [skillData, setSkillData] = useState<readonly SkillData[]>(skills)
    const [activeProjects, setActiveProjects] =
        useState<readonly ProjectData[]>(projects)

    const className = active ? 'page active' : 'page'

    const filterProjects = () => {
        // back to the grid, or an open card that doesn't match the new filter
        // leaves the page blank
        projects.forEach((project) => {
            project.active = undefined
        })
        setActiveProjects(
            projects.filter((project) => {
                let filtered = false
                project.skills.map((skill) => {
                    skillData.map((dataSkill) => {
                        if (skill.name === dataSkill.name) {
                            filtered = filtered || !!dataSkill.active
                        }
                    })
                })
                filtered =
                    filtered ||
                    skillData.filter((skill) => !!skill.active).length == 0
                return filtered
            })
        )
    }

    /**
     * project.active === 1: Project is Expanded
     * project.active === 0: Project is Preview
     * project.active === -1: Project is Hidden
     * @param projectName name of selected project
     */
    const handleSelectProject = (projectName: string) => {
        const newProjects = activeProjects.slice()
        newProjects.map((project) => {
            const selectedProject = project.name === projectName
            const activeProject =
                project.active === undefined || project.active === 0
            if (selectedProject && activeProject) {
                project.active = 1
            } else if (activeProject) {
                project.active = -1
            } else {
                project.active = 0
            }
        })
        setActiveProjects(newProjects)
    }

    return (
        <div className={className} id='projects-page'>
            <h1 className='s center-align'>Projects</h1>
            <h1 className='m l'>Projects</h1>
            <SkillFilter
                skillData={skillData}
                setSkillData={setSkillData}
                filterProjects={filterProjects}
            />
            <div className='grid'>
                {activeProjects.map((project, index) => {
                    return (
                        <Project
                            project={project}
                            skillData={skillData}
                            setSkillData={setSkillData}
                            filterProjects={filterProjects}
                            handleSelectProject={handleSelectProject}
                            key={`projects-${project.name}-${index}`}
                        />
                    )
                })}
            </div>
        </div>
    )
}

export default Projects
