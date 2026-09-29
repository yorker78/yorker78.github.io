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
                            Hi, I'm Billy York. I am a Software Engineer with a
                            background in full stack development and DevOps, now
                            specialized in Machine Learning. I hold a Bachelor's
                            of Science in Software Engineering (December 2025)
                            and a Master's of Science in Machine Learning
                            (August 2026), both from the{' '}
                            <a
                                className='link'
                                target='_blank'
                                href='https://www.msoe.edu/'>
                                Milwaukee School of Engineering
                                <i className='tiny' aria-hidden>
                                    open_in_new
                                </i>
                            </a>
                            . Before I returned to academia to finish my B.S.
                            from before covid, I worked full time developing
                            full stack systems which I've now paired with a
                            focus on Machine Learning through obtaining an M.S.,
                            meaning developing both the model and the
                            infrastructure putting it into production. I'm
                            looking for roles where I can continue that
                            combination, a role where the engineer is both
                            building and shipping the ML system end-to-end. Take
                            a look at the projects I've built, the places I've
                            worked, or my resume for the details, and reach out
                            if you think I'd be the right fit for you!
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
