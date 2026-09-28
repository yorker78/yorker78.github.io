interface FooterProps {
    mode: string | Promise<IBeerCssTheme> | undefined
}

const Footer = (props: FooterProps) => {
    const { mode } = props
    let iconTheme = mode
    if (iconTheme === 'auto') {
        iconTheme = ui('mode')
    }
    return (
        <footer className='max bottom transparent'>
            <div className='grid'>
                <span className='left-align s1 m1 l2'></span>
                <span className='left-align s6 m5 l4'>
                    © 2026 Copyright Billy York
                </span>
                <span className='right-align middle-align s4 m5 l4'>
                    <span>
                        <a
                            target='_blank'
                            href='https://msoe.joinhandshake.com/stu/users/55266622'>
                            <i className='tiny'>
                                <img
                                    src={`../assets/img/handshake-${iconTheme}.png`}
                                />
                            </i>
                        </a>
                        <span className='tooltip'>Handshake</span>
                    </span>
                    &nbsp;
                    <span>
                        <a
                            target='_blank'
                            href='https://www.linkedin.com/in/billy-york/'>
                            <i className='tiny'>
                                <img
                                    src={`../assets/img/linkedin-${iconTheme}.png`}
                                />
                            </i>
                        </a>
                        <span className='tooltip'>LinkedIn</span>
                    </span>
                    &nbsp;
                    <span>
                        <a target='_blank' href='https://github.com/yorkwmsoe/'>
                            <i className='tiny'>
                                <img
                                    src={`./assets/img/github-${iconTheme}.png`}
                                />
                            </i>
                        </a>
                        <span className='tooltip'>GitHub</span>
                    </span>
                </span>
            </div>
        </footer>
    )
}

export default Footer
