const AboutMe = () => {
    return (
        <article className='border round'>
            <div className='grid no-space'>
                <div className='s12 l6'>
                    <img
                        className='max-width auto-height'
                        src='/assets/img/billy.jpg'
                        alt='Billy York'
                    />
                </div>
                <div className='s12 l6'>
                    <div className='padding'>
                        <h5>Thanks For Stopping By!</h5>
                        <p>
                            Hi, I'm Billy York, a software engineer with a
                            background in full stack development and DevOps, now
                            focused on machine learning. I hold a B.S. in
                            Software Engineering (December 2025) and an M.S. in
                            Machine Learning (August 2026), both from the{' '}
                            <a
                                className='link'
                                target='_blank'
                                href='https://www.msoe.edu/'>
                                Milwaukee School of Engineering
                                <i className='tiny' aria-hidden>
                                    open_in_new
                                </i>
                            </a>
                            .
                        </p>
                        <p>
                            Before going back to school, I spent over two years
                            as a full stack developer at ADT and Equifax,
                            building Java Spring Boot services and React front
                            ends. Adding the M.S. to that means I can build both
                            the model and the infrastructure that runs it in
                            production. I'm looking for a role where I do both,
                            building and shipping the ML system end to end. Take
                            a look at my projects, the places I've worked, or my
                            resume, and reach out if you think I'd be a good
                            fit!
                        </p>
                        <nav className='wrap contact-links'>
                            <button className='button' data-ui='#contact-form'>
                                GET IN TOUCH
                            </button>
                            <a
                                className='button border'
                                target='_blank'
                                rel='noreferrer'
                                href='https://www.linkedin.com/in/billy-york/'>
                                <i
                                    className='devicon-linkedin-plain colored'
                                    aria-hidden
                                />
                                <span>LinkedIn</span>
                            </a>
                            <a
                                className='button border'
                                target='_blank'
                                rel='noreferrer'
                                href='https://github.com/yorker78'>
                                <i
                                    className='devicon-github-original colored'
                                    aria-hidden
                                />
                                <span>GitHub</span>
                            </a>
                            <a
                                className='button border'
                                href='mailto:billyyork@billyyork.com'>
                                <i aria-hidden>mail</i>
                                <span>Email</span>
                            </a>
                        </nav>
                    </div>
                </div>
            </div>
        </article>
    )
}

export default AboutMe
