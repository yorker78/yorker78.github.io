import 'beercss'
const AboutMe = () => {
    return (
        <article className='border round'>
            <div className='grid no-space'>
                <div className='s12 l6'>
                    <img
                        className='max-width auto-height'
                        src='../assets/img/billy.jpg'
                    />
                </div>
                <div className='s12 l6'>
                    <div className='padding'>
                        <h5>Thanks For Stopping By!</h5>
                        <p>
                            Hi, I'm Billy York. I am a Full Stack Developer with
                            a Bachelor's of Science in Software Engineering
                            (December 2025) from the{' '}
                            <a className='link'>
                                Milwaukee School of Engineering
                                <i className='tiny'>open_in_new</i>
                            </a>{' '}
                            and I'm currently finishing my Master's of Science
                            in Machine Learning (Summer 2026) from MSOE as well.
                            I have worked in a wide variety of Software
                            Development Roles, but most of my work has been in
                            full stack web development with a focus on the
                            back-end. I'm excited by the sudden explosion in
                            Artificial Intelligence and Machine Learning and
                            looking forward to working on them in any future
                            role. If you want to know more about what I've done,
                            you can checkout some of the projects I've made, the
                            places I've worked, or go straight to my resume. If
                            you think I'm the right fit for you, please feel
                            free to reach out!{' '}
                        </p>
                        <button className='button' data-ui='#contact-form'>
                            GET IN TOUCH
                        </button>
                    </div>
                </div>
            </div>
        </article>
    )
}

export default AboutMe
