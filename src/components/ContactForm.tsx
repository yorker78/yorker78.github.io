import { useState } from 'react'
import { useSubmit } from '@formspree/react'

type FormInputs = {
    name: string
    email: string
    message: string
}

type Status = 'idle' | 'sending' | 'failed'

const ContactForm = () => {
    const submit = useSubmit<FormInputs>('xaqkaplw')
    const [status, setStatus] = useState<Status>('idle')

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        const form = event.currentTarget
        setStatus('sending')
        try {
            // Formspree reports network and validation failures as an error
            // result rather than throwing; either way the dialog stays open
            // with the message intact so it can be resent
            const result = await submit(event)
            if (result.kind === 'success') {
                form.reset()
                setStatus('idle')
                ui('#contact-form')
                ui('#contact-sent')
                return
            }
        } catch {
            // handled below
        }
        setStatus('failed')
    }

    return (
        <>
            <dialog id='contact-form' className='auto-height large-width'>
                <h5>Contact Form</h5>
                <form onSubmit={handleSubmit}>
                    <div className='grid'>
                        <div className='s12 m12 l6'>
                            <div className='field label prefix round border'>
                                <i aria-hidden>account_circle</i>
                                <input
                                    type='text'
                                    id='form-name'
                                    name='name'
                                    required
                                />
                                <label htmlFor='form-name'>Name</label>
                            </div>
                        </div>
                        <div className='s12 m12 l6'>
                            <div className='field label prefix round border'>
                                <i aria-hidden>mail</i>
                                <input
                                    type='email'
                                    id='form-email'
                                    name='email'
                                    required
                                />
                                <label htmlFor='form-email'>Email</label>
                            </div>
                        </div>
                        <div className='s12 m12 l12'>
                            <div className='field label prefix round border extra'>
                                <i aria-hidden>message</i>
                                <textarea
                                    id='form-message'
                                    name='message'
                                    required
                                    wrap='soft'></textarea>
                                <label htmlFor='form-message'>Message</label>
                            </div>
                        </div>
                    </div>
                    {status === 'failed' && (
                        <p className='error-text' role='alert'>
                            Your message didn't send. Please try again, or reach
                            me on{' '}
                            <a
                                href='https://www.linkedin.com/in/billy-york/'
                                target='_blank'
                                rel='noreferrer'>
                                LinkedIn
                            </a>
                            .
                        </p>
                    )}
                    <nav className='no-space'>
                        <button
                            type='button'
                            className='transparent link left'
                            data-ui='#contact-form'
                            onClick={() => {
                                setStatus('idle')
                            }}>
                            Cancel
                        </button>
                        <span className='max'></span>
                        <button
                            className='transparent link right'
                            disabled={status === 'sending'}>
                            {status === 'sending' ? 'Sending' : 'Submit'}
                            <i aria-hidden>send</i>
                        </button>
                    </nav>
                </form>
            </dialog>
            <div id='contact-sent' className='snackbar' role='status'>
                <i aria-hidden>check_circle</i>
                <span>Message sent. Thanks for reaching out!</span>
            </div>
        </>
    )
}

export default ContactForm
