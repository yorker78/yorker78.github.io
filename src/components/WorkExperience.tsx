import type { WorkData } from '../pages/Work'
import { skillIconClass } from '../utils/skillIcon'

interface WorkExperienceProps {
    experience: WorkData
    handleSelectExperience: (experienceTitle: string) => void
}

const WorkExperience = (props: WorkExperienceProps) => {
    const { experience, handleSelectExperience } = props

    if (experience.active === undefined || experience.active === 0) {
        return (
            <div
                className='s12 m12 l6 round wave card-cell'
                onClick={() => {
                    handleSelectExperience(experience.title)
                }}>
                <article className='border round'>
                    <div className='row'>
                        <img className='circle large' src={experience.img} />
                        <div className='s4 m4 l4'>
                            <h5>{experience.previewTitle}</h5>
                            <p>{experience.subtitle}</p>
                        </div>
                    </div>
                    <ul>
                        {experience.skills.map((skill, index) => {
                            return (
                                <button
                                    key={`${experience.title}-skill-${index}`}
                                    className='chip round tiny-margin'>
                                    <i
                                        className={skillIconClass(
                                            skill.className
                                        )}></i>
                                    <span>{skill.name}</span>
                                </button>
                            )
                        })}
                    </ul>
                    <div className='s1 m1 l1'>
                        <a
                            className='button'
                            target='_blank'
                            href={experience.linkURL}
                            style={{ zIndex: '7' }}
                            onClick={(e) => {
                                e.stopPropagation()
                            }}>
                            {experience.linkText}
                            <i className='right'>open_in_new</i>
                        </a>
                    </div>
                </article>
            </div>
        )
    } else if (experience.active === 1) {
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
                                            handleSelectExperience(
                                                experience.title
                                            )
                                        }}>
                                        arrow_back
                                    </i>
                                </div>
                                <div className='s11'>
                                    <aside className='left padding'>
                                        <img
                                            className='circle extra'
                                            src={experience.img}
                                        />
                                    </aside>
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
                    <ul>
                        {experience.skills.map((skill, index) => {
                            return (
                                <button
                                    key={`${experience.title}-skill-${index}`}
                                    className='chip round tiny-margin'>
                                    <i
                                        className={skillIconClass(
                                            skill.className
                                        )}></i>
                                    <span>{skill.name}</span>
                                </button>
                            )
                        })}
                    </ul>
                    <div className='s1 m1 l1'>
                        <a
                            className='button'
                            target='_blank'
                            href={experience.linkURL}
                            style={{ zIndex: '7' }}
                            onClick={(e) => {
                                e.stopPropagation()
                            }}>
                            {experience.linkText}
                            <i className='right'>open_in_new</i>
                        </a>
                    </div>
                </article>
            </div>
        )
    } else {
        return
    }
}

export default WorkExperience
