import type { SkillData } from '../pages/Projects'
import { skillIconClass } from '../utils/skillIcon'

interface SkillFilterProps {
    skills: readonly SkillData[]
    activeSkills: ReadonlySet<string>
    onToggleSkill: (skillName: string) => void
}

const SkillFilter = (props: SkillFilterProps) => {
    const { skills, activeSkills, onToggleSkill } = props

    return (
        <fieldset className='round'>
            <legend>Filter by Skill</legend>
            <div className='center-align'>
                {skills.map((skill) => {
                    const skillActive = activeSkills.has(skill.name)
                    const buttonClass = skillActive
                        ? 'chip round fill tiny-margin'
                        : 'chip round tiny-margin'
                    return (
                        <button
                            key={`filter-${skill.name}`}
                            className={buttonClass}
                            aria-pressed={skillActive}
                            onClick={() => {
                                onToggleSkill(skill.name)
                            }}>
                            <i className={skillIconClass(skill.className)} />
                            <span>{skill.name}</span>
                        </button>
                    )
                })}
            </div>
        </fieldset>
    )
}

export default SkillFilter
