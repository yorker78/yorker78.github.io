import Prose from './Prose'
import type { ProjectData, SkillData } from '../pages/Projects'
import { skillIconClass } from '../utils/skillIcon'

interface ProjectProps {
    project: ProjectData
    skillData: readonly SkillData[]
    setSkillData: (skillData: SkillData[]) => void
    filterProjects: () => void
    handleSelectProject: (projectName: string) => void
}

const Project = (props: ProjectProps) => {
    const {
        project,
        skillData,
        setSkillData,
        filterProjects,
        handleSelectProject,
    } = props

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

    if (project.active === undefined || project.active === 0) {
        return (
            <div
                className='s12 m12 l6 round wave card-cell'
                onClick={() => {
                    handleSelectProject(project.name)
                }}>
                <article className='border round'>
                    <div className='row'>
                        {project.img && (
                            <img className='circle large' src={project.img} />
                        )}
                        <div className='s4 m4 l4'>
                            <h5>{project.name}</h5>
                            <p>{project.subtitle}</p>
                        </div>
                    </div>
                    <ul>
                        {project.skills.map((skill, index) => {
                            const skillActive = !!skillData.find(
                                (dataSkill) => dataSkill.name === skill.name
                            )?.active
                            const buttonClass = skillActive
                                ? 'chip round tiny-margin fill'
                                : 'chip round tiny-margin'
                            const iconClass = skillIconClass(skill.className)
                            return (
                                <button
                                    key={`${project.name}-skill-${index}`}
                                    className={buttonClass}
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        handleSkillChange(skill.name)
                                    }}>
                                    <i className={iconClass} />
                                    <span>{skill.name}</span>
                                </button>
                            )
                        })}
                    </ul>
                    {project.linkURL && (
                        <div className='s1 m1 l1'>
                            <a
                                className='button'
                                target='_blank'
                                href={project.linkURL}
                                style={{ zIndex: '7' }}
                                onClick={(e) => {
                                    e.stopPropagation()
                                }}>
                                {project.linkText}
                                <i className='right'>open_in_new</i>
                            </a>
                        </div>
                    )}
                </article>
            </div>
        )
    } else if (project.active === 1) {
        return (
            <div className='s12'>
                <article className='border round responsive'>
                    <div className='grid'>
                        <div className='s12 m6 l7'>
                            <div className='grid'>
                                <div className='s1'>
                                    <i
                                        className='extra round wave middle'
                                        onClick={() => {
                                            handleSelectProject(project.name)
                                        }}>
                                        arrow_back
                                    </i>
                                </div>
                                <div className='s11'>
                                    {project.img && (
                                        <aside className='left padding'>
                                            <img
                                                className='circle extra'
                                                src={project.img}
                                            />
                                        </aside>
                                    )}
                                    <h2>{project.name}</h2>
                                    <p>{project.subtitle}</p>
                                </div>
                            </div>
                        </div>
                        <div className='l1'></div>
                        <div className='s12 m5 l4 no-line right'>
                            <table>
                                <tbody>
                                    <tr>
                                        <td className='right-align'>
                                            <strong>Context:</strong>
                                        </td>
                                        <td className='left-align'>
                                            {project.context}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className='right-align'>
                                            <strong>Time Frame:</strong>
                                        </td>
                                        <td className='left-align'>
                                            {project.timeFrame}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className='right-align'>
                                            <strong>Team Size:</strong>
                                        </td>
                                        <td className='left-align'>
                                            {project.teamSize}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td className='right-align'>
                                            <strong>My Role:</strong>
                                        </td>
                                        <td className='left-align'>
                                            {project.role}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    {project.intro && <Prose text={project.intro} />}
                    {project.sections.map((section, index) => (
                        <div
                            key={`${project.name}-${section.heading}`}
                            className='project-section'>
                            <h6>{section.heading}</h6>
                            <Prose
                                text={section.body}
                                imageSide={index % 2 ? 'right' : 'left'}
                            />
                        </div>
                    ))}
                    <ul>
                        {project.skills.map((skill, index) => {
                            const skillActive = !!skillData.find(
                                (dataSkill) => dataSkill.name === skill.name
                            )?.active
                            const buttonClass = skillActive
                                ? 'chip round fill tiny-margin'
                                : 'chip round tiny-margin'
                            const iconClass = skillIconClass(skill.className)
                            return (
                                <button
                                    key={`${project.name}-skill-${index}`}
                                    className={buttonClass}
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        handleSkillChange(skill.name)
                                    }}>
                                    <i className={iconClass} />
                                    <span>{skill.name}</span>
                                </button>
                            )
                        })}
                    </ul>
                    {project.linkURL && (
                        <a
                            className='button'
                            target='_blank'
                            href={project.linkURL}
                            style={{ zIndex: '7' }}
                            onClick={(e) => {
                                e.stopPropagation()
                            }}>
                            {project.linkText}
                            <i className='right'>open_in_new</i>
                        </a>
                    )}
                </article>
            </div>
        )
    } else {
        return
    }
}

export default Project
