import type { WorkData } from '../utils/loadWork'
import type { SkillData } from '../pages/Projects'
import { skillIconClass } from '../utils/skillIcon'
import { href, navigate } from '../utils/route'

// Labels rather than buttons: the work page has no skill filter, so a
// button here would be a Tab stop that does nothing.
const SkillChips = (props: { skills: readonly SkillData[] }) => (
    <ul>
        {props.skills.map((skill) => (
            <span key={skill.name} className='chip round tiny-margin'>
                <i className={skillIconClass(skill.className)} />
                <span>{skill.name}</span>
            </span>
        ))}
    </ul>
)

const CompanyLink = (props: { experience: WorkData }) => {
    const { experience } = props
    return (
        <a
            className='button border'
            target='_blank'
            rel='noreferrer'
            href={experience.linkURL}
            style={{ zIndex: '7' }}
            onClick={(e) => {
                e.stopPropagation()
            }}>
            {experience.linkText}
            <i className='right' aria-hidden>
                open_in_new
            </i>
        </a>
    )
}

// "ADT | Contract-to-hire, then Full Time" -> "Contract-to-hire, then Full Time"
const kind = (experience: WorkData) => experience.title.split(' | ')[1] ?? ''

interface WorkExperienceProps {
    experience: WorkData
    // the full summary, rather than a card in the grid
    expanded: boolean
}

const WorkExperience = (props: WorkExperienceProps) => {
    const { experience, expanded } = props

    if (!expanded) {
        return (
            <div
                id={`work-${experience.slug}`}
                className='s12 m12 l6 round wave card-cell'
                onClick={() => {
                    navigate('work', experience.slug)
                }}>
                <article className='border round'>
                    <div className='row'>
                        <img
                            className='circle large'
                            src={experience.img}
                            alt=''
                        />
                        <div className='s4 m4 l4'>
                            <h5>
                                {/* the card's keyboard target; a click
                                    anywhere on the card does the same */}
                                <a
                                    className='card-title'
                                    href={href('work', experience.slug)}
                                    onClick={(e) => {
                                        e.stopPropagation()
                                    }}>
                                    {experience.previewTitle}
                                </a>
                            </h5>
                            <p>{experience.subtitle}</p>
                            {/* title and dates on the card, so the timeline
                                reads without opening each job */}
                            <p className='small-text'>
                                <strong>{experience.role}</strong>
                                {kind(experience) && ` (${kind(experience)})`}
                                <br />
                                {experience.startDate} - {experience.endDate}
                            </p>
                        </div>
                    </div>
                    <SkillChips skills={experience.skills} />
                    <nav className='wrap'>
                        <a
                            className='button'
                            href={href('work', experience.slug)}
                            aria-label={`Read more about ${experience.previewTitle}`}
                            onClick={(e) => {
                                e.stopPropagation()
                            }}>
                            <i aria-hidden>read_more</i>
                            <span>Read more</span>
                        </a>
                        <CompanyLink experience={experience} />
                    </nav>
                </article>
            </div>
        )
    }

    return (
        <div className='s12'>
            <article className='border round responsive'>
                <div className='grid'>
                    <div className='s12 m6 l7'>
                        <a
                            className='button border small round'
                            href={href('work')}>
                            <i aria-hidden>arrow_back</i>
                            <span>All work</span>
                        </a>
                        <div className='row top-align'>
                            <img
                                className='circle large'
                                src={experience.img}
                                alt=''
                            />
                            <div className='max'>
                                <h4>{experience.title}</h4>
                                <p>{experience.subtitle}</p>
                            </div>
                        </div>
                    </div>
                    <div className='l1'></div>
                    <div className='s12 m5 l4 no-line right'>
                        <table>
                            <tbody>
                                <tr>
                                    <td className='right-align'>
                                        <strong>Start Date:</strong>
                                    </td>
                                    <td className='left-align'>
                                        {experience.startDate}
                                    </td>
                                </tr>
                                <tr>
                                    <td className='right-align'>
                                        <strong>End Date:</strong>
                                    </td>
                                    <td className='left-align'>
                                        {experience.endDate}
                                    </td>
                                </tr>
                                <tr>
                                    <td className='right-align'>
                                        <strong>Team:</strong>
                                    </td>
                                    <td className='left-align'>
                                        {experience.team}
                                    </td>
                                </tr>
                                <tr>
                                    <td className='right-align'>
                                        <strong>Role:</strong>
                                    </td>
                                    <td className='left-align'>
                                        {experience.role}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <br />
                <div className='s12'>
                    <p>{experience.summary}</p>
                </div>
                <SkillChips skills={experience.skills} />
                <CompanyLink experience={experience} />
            </article>
        </div>
    )
}

export default WorkExperience
