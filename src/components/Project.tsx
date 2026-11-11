import Prose from './Prose'
import type { ProjectData, SkillData } from '../pages/Projects'
import { skillIconClass } from '../utils/skillIcon'
import { href, navigate } from '../utils/route'

interface SkillChipsProps {
    skills: readonly SkillData[]
    activeSkills: ReadonlySet<string>
    onToggleSkill: (skillName: string) => void
}

const SkillChips = (props: SkillChipsProps) => {
    const { skills, activeSkills, onToggleSkill } = props
    return (
        <ul>
            {skills.map((skill) => {
                const skillActive = activeSkills.has(skill.name)
                const buttonClass = skillActive
                    ? 'chip round tiny-margin fill'
                    : 'chip round tiny-margin'
                return (
                    <button
                        key={skill.name}
                        className={buttonClass}
                        aria-pressed={skillActive}
                        onClick={(e) => {
                            // don't also open the card underneath
                            e.stopPropagation()
                            onToggleSkill(skill.name)
                        }}>
                        <i className={skillIconClass(skill.className)} />
                        <span>{skill.name}</span>
                    </button>
                )
            })}
        </ul>
    )
}

const ProjectLink = (props: { project: ProjectData }) => {
    const { project } = props
    if (!project.linkURL) return null
    return (
        <a
            className='button border'
            target='_blank'
            rel='noreferrer'
            href={project.linkURL}
            style={{ zIndex: '7' }}
            onClick={(e) => {
                e.stopPropagation()
            }}>
            {project.linkText}
            <i className='right' aria-hidden>
                open_in_new
            </i>
        </a>
    )
}

interface ProjectProps {
    project: ProjectData
    // the full write-up, rather than a card in the grid
    expanded: boolean
    activeSkills: ReadonlySet<string>
    onToggleSkill: (skillName: string) => void
}

const Project = (props: ProjectProps) => {
    const { project, expanded, activeSkills, onToggleSkill } = props

    if (!expanded) {
        return (
            <div
                id={`project-${project.slug}`}
                className='s12 m12 l6 round wave card-cell'
                onClick={() => {
                    navigate('projects', project.slug)
                }}>
                <article className='border round'>
                    <div className='row'>
                        {project.img && (
                            <img
                                className='circle large'
                                src={project.img}
                                alt=''
                            />
                        )}
                        <div className='s4 m4 l4'>
                            <h5>
                                {/* the card's keyboard target; a click
                                    anywhere on the card does the same */}
                                <a
                                    className='card-title'
                                    href={href('projects', project.slug)}
                                    onClick={(e) => {
                                        e.stopPropagation()
                                    }}>
                                    {project.name}
                                </a>
                            </h5>
                            <p>{project.subtitle}</p>
                        </div>
                    </div>
                    <SkillChips
                        skills={project.skills}
                        activeSkills={activeSkills}
                        onToggleSkill={onToggleSkill}
                    />
                    {/* a visible way in: nothing else on a phone says the
                        card opens a write-up */}
                    <nav className='wrap'>
                        <a
                            className='button'
                            href={href('projects', project.slug)}
                            aria-label={`Read more about ${project.name}`}
                            onClick={(e) => {
                                e.stopPropagation()
                            }}>
                            <i aria-hidden>article</i>
                            <span>Read more</span>
                        </a>
                        <ProjectLink project={project} />
                    </nav>
                </article>
            </div>
        )
    }

    return (
        <div id={`project-${project.slug}`} className='s12'>
            <article className='border round responsive'>
                <div className='grid'>
                    <div className='s12 m6 l7'>
                        <div className='grid'>
                            <div className='s1'>
                                <a
                                    className='wave round middle'
                                    href={href('projects')}
                                    aria-label='Back to all projects'>
                                    <i className='extra' aria-hidden>
                                        arrow_back
                                    </i>
                                </a>
                            </div>
                            <div className='s11'>
                                {project.img && (
                                    <aside className='left padding'>
                                        <img
                                            className='circle extra'
                                            src={project.img}
                                            alt=''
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
                    <div key={section.heading} className='project-section'>
                        <h6>{section.heading}</h6>
                        <Prose
                            text={section.body}
                            imageSide={index % 2 ? 'right' : 'left'}
                        />
                    </div>
                ))}
                <SkillChips
                    skills={project.skills}
                    activeSkills={activeSkills}
                    onToggleSkill={onToggleSkill}
                />
                <ProjectLink project={project} />
            </article>
        </div>
    )
}

export default Project
