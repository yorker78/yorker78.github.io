import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'

interface SectionImageProps {
    src: string
    alt: string
    side: 'left' | 'right'
    // pixels, from ![alt|120](src)
    width?: number
    // black-line diagrams flip to light lines in dark mode, from ![alt|invert](src)
    invert?: boolean
}

/**
 * A section's image, floated beside the text. Clicking it (or Enter on it)
 * opens it full size, since screenshots of text are unreadable at 288px.
 */
const SectionImage = (props: SectionImageProps) => {
    const { src, alt, side, width, invert } = props
    const [open, setOpen] = useState(false)
    const trigger = useRef<HTMLButtonElement>(null)
    const close = useRef<HTMLButtonElement>(null)

    useEffect(() => {
        if (!open) return
        close.current?.focus()
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(false)
        }
        document.addEventListener('keydown', onKey)
        // focus goes back to the image that opened it
        const opener = trigger.current
        return () => {
            document.removeEventListener('keydown', onKey)
            opener?.focus()
        }
    }, [open])

    // read by .section-image in App.css
    const style = width
        ? ({ '--image-width': `${width}px` } as CSSProperties)
        : undefined
    const imgClass = invert ? 'dark-invert' : undefined

    return (
        <aside
            className={`${side} section-image padding${width ? ' sized' : ''}`}
            style={style}>
            <button
                ref={trigger}
                className='image-zoom'
                aria-label={alt ? `Enlarge image: ${alt}` : 'Enlarge image'}
                onClick={() => setOpen(true)}>
                <img src={src} alt={alt} className={imgClass} />
            </button>
            {/* rendered into <body> so nothing in the card, like the
                link buttons' z-index, can stack on top of it */}
            {open &&
                createPortal(
                    <div
                        className='lightbox'
                        role='dialog'
                        aria-modal='true'
                        aria-label={alt || 'Enlarged image'}
                        onClick={() => setOpen(false)}>
                        {/* the backdrop is on the frame, so the dark-mode
                        invert filter on the image doesn't flip it too */}
                        <div className='lightbox-frame'>
                            <img src={src} alt={alt} className={imgClass} />
                        </div>
                        <button
                            ref={close}
                            className='circle transparent lightbox-close'
                            aria-label='Close'
                            onClick={() => setOpen(false)}>
                            <i aria-hidden>close</i>
                        </button>
                    </div>,
                    document.body
                )}
        </aside>
    )
}

export default SectionImage
