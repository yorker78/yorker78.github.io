import type { SkillData } from '../pages/Projects'
import { skillIconClass } from '../utils/skillIcon'

interface SkillFilterProps {
    skillData: readonly SkillData[]
    setSkillData: (skillData: SkillData[]) => void
    filterProjects: () => void
}

const SkillFilter = (props: SkillFilterProps) => {
    const { skillData, setSkillData, filterProjects } = props

    const handleSkillChange = (skillName: string) => {
        const newSkills = skillData.slice()
        newSkills.map((dataSkill) => {
            if (dataSkill.name == skillName) {
                dataSkill.active = !dataSkill.active
            }
        })
        setSkillData(newSkills)
        filterProjects()
    }

    return (
        <fieldset className='round'>
            <legend>Filter by Skill</legend>
            <div className='center-align'>
                {skillData.map((skill, index) => {
                    const buttonClass = skill.active
                        ? 'chip round fill tiny-margin'
                        : 'chip round tiny-margin'
                    const iconClass = skillIconClass(skill.className)
                    return (
                        <button
                            key={`filter-${skill.name}-${index}`}
                            className={buttonClass}
                            onClick={() => {
                                handleSkillChange(skill.name)
                            }}>
                            <i className={iconClass} />
                            <span>{skill.name}</span>
                        </button>
                    )
                })}
            </div>
        </fieldset>
    )
}

export default SkillFilter
