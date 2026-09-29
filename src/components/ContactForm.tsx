import { useSubmit } from '@formspree/react'

type FormInputs = {
    name: string
    email: string
    message: string
}

const ContactForm = () => {
    const submit = useSubmit<FormInputs>('xaqkaplw')

    const handleSubmit = (
        submission: React.SubmitEvent<HTMLFormElement> | (FormInputs | FormData)
    ) => {
        submit(submission)
        ui('#contact-form')
    }

    return (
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
                <nav className='no-space'>
                    <button
                        className='transparent link left'
                        data-ui='#contact-form'>
                        Cancel
                    </button>
                    <span className='max'></span>
                    <button className='transparent link right'>
                        Submit<i aria-hidden>send</i>
                    </button>
                </nav>
            </form>
        </dialog>
    )
}

export default ContactForm
