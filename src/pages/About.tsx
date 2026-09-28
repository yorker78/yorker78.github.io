import AboutMe from '../components/AboutMe'
import ContactForm from '../components/ContactForm'

interface AboutProps {
    active: boolean
}

const About = (props: AboutProps) => {
    const { active } = props

    const className = active ? 'page active' : 'page'

    return (
        <>
            <div className={className} id='about-page'>
                <h1 className='s center-align'>About Me</h1>
                <h1 className='m l'>About Me</h1>
                <AboutMe />
                <ContactForm />
            </div>
        </>
    )
}

export default About
