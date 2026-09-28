import { useState } from 'react'
import type { SkillData } from './Projects'
import work from '../assets/data/work.json'
import WorkExperience from '../components/WorkExperience'

interface WorkProps {
    active: boolean
}

export interface WorkData {
    previewTitle: string
    title: string
    subtitle: string
    linkURL: string
    linkText: string
    img: string
    skills: SkillData[]
    team: string
    role: string
    startDate: string
    endDate: string
    summary: string
    active?: number
}

const Work = (props: WorkProps) => {
    const { active } = props

    const [activeExperiences, setActiveExperiences] =
        useState<readonly WorkData[]>(work)

    const className = active ? 'page active' : 'page'

    const handleSelectExperience = (experienceTitle: string) => {
        const newExperiences = activeExperiences.slice()
        newExperiences.map((experience) => {
            const selectedExperience = experience.title === experienceTitle
            const activeExperience =
                experience.active === undefined || experience.active === 0
            if (selectedExperience && activeExperience) {
                experience.active = 1
            } else if (activeExperience) {
                experience.active = -1
            } else {
                experience.active = 0
            }
        })
        setActiveExperiences(newExperiences)
    }

    return (
        <div className={className} id='work-page'>
            <h1 className='s center-align'>Work Experience</h1>
            <h1 className='m l'>Work Experience</h1>
            <div className='grid'>
                {activeExperiences.map((experience, index) => {
                    return (
                        <WorkExperience
                            experience={experience}
                            handleSelectExperience={handleSelectExperience}
                            key={`work-${experience.title}-${index}`}
                        />
                    )
                })}
            </div>
        </div>
    )
}

export default Work
