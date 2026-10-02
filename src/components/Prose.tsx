import { Fragment, type ReactNode } from 'react'
import SectionImage from './SectionImage'

// Order matters: code first (so markup inside `...` isn't touched by the
// bold/italic/link passes), then links, then bold, then italic.
const INLINE_PATTERNS: {
    regex: RegExp
    render: (m: RegExpExecArray) => ReactNode
}[] = [
    {
        regex: /`([^`]+)`/,
        render: (m) => <code key={m.index}>{m[1]}</code>,
    },
    {
        regex: /\[([^\]]+)]\(([^)]+)\)/,
        render: (m) => (
            <a key={m.index} href={m[2]} target='_blank' rel='noreferrer'>
                {m[1]}
            </a>
        ),
    },
    {
        regex: /\*\*([^*]+)\*\*/,
        render: (m) => <strong key={m.index}>{m[1]}</strong>,
    },
    {
        regex: /(?<![*\w])\*([^*]+)\*(?![*\w])/,
        render: (m) => <em key={m.index}>{m[1]}</em>,
    },
]

const renderInline = (text: string): ReactNode[] => {
    for (const { regex, render } of INLINE_PATTERNS) {
        const match = regex.exec(text)
        if (match) {
            const before = text.slice(0, match.index)
            const after = text.slice(match.index + match[0].length)
            return [
                ...(before ? renderInline(before) : []),
                render(match),
                ...(after ? renderInline(after) : []),
            ]
        }
    }
    return [text]
}

interface ProseProps {
    text: string
    // which side a section image floats on
    imageSide?: 'left' | 'right'
}

const IMAGE = /^!\[([^\]]*)]\(([^)]+)\)$/

// "alt text|120", "alt text|120x80", "alt text|invert", "alt text|invert|120"
const parseImageAlt = (raw: string) => {
    const [alt, ...options] = raw.split('|')
    const width = options.find((o) => /^\d+(x\d+)?$/.test(o.trim()))
    return {
        alt: alt.trim(),
        width: width ? parseInt(width) : undefined,
        invert: options.some((o) => o.trim() === 'invert'),
    }
}

/**
 * Renders plain-prose markdown: paragraphs separated by a blank line, with
 * inline `code`, **bold**, *italic*, and [links](url). A paragraph that is
 * only `![alt](src)` becomes a floated image beside the text that opens full
 * size when clicked. Options go after pipes in the alt text: `|120` sets the
 * width in pixels, the same syntax Obsidian uses (a height, as in `|120x80`,
 * is ignored so the image keeps its shape), and `|invert` flips a black-line
 * diagram to light lines in dark mode. No headings or
 * lists - project bodies don't use them, and Project.tsx renders each
 * "## Heading" section's own <h6> separately before this ever sees the text.
 */
const Prose = (props: ProseProps) => {
    const paragraphs = props.text
        .replace(/\r\n/g, '\n')
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter((paragraph) => paragraph.length > 0)

    return (
        <>
            {paragraphs.map((paragraph, index) => {
                const image = IMAGE.exec(paragraph)
                if (image) {
                    return (
                        <SectionImage
                            key={index}
                            src={image[2]}
                            side={props.imageSide ?? 'right'}
                            {...parseImageAlt(image[1])}
                        />
                    )
                }
                return (
                    <p key={index}>
                        {renderInline(paragraph).map((node, i) => (
                            <Fragment key={i}>{node}</Fragment>
                        ))}
                    </p>
                )
            })}
        </>
    )
}

export default Prose
