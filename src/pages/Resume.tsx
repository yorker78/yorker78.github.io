import ResumeDisplay from '../components/ResumeDisplay'

interface ResumeProps {
    active: boolean
}

const Resume = (props: ResumeProps) => {
    const { active } = props

    const className = active ? 'page active' : 'page'

    return (
        <div className={className} id='resume-page'>
            <h1 className='s center-align'>Resume</h1>
            <h1 className='m l'>Resume</h1>
            <ResumeDisplay />
        </div>
    )
}

export default Resume
