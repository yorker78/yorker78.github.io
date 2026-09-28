export interface ProjectSection {
    heading: string
    body: string
}

export interface ParsedBody {
    intro: string
    sections: ProjectSection[]
}

/**
 * Splits a markdown body into sections on level-2 headings ("## Heading").
 * Anything before the first heading is returned as `intro`. Headings inside
 * fenced code blocks are ignored, and heading text is free-form, so renaming
 * a section never requires a code change.
 */
export const splitSections = (body: string): ParsedBody => {
    const sections: ProjectSection[] = []
    const introLines: string[] = []
    let current: { heading: string; lines: string[] } | undefined
    let inFence = false

    const flush = () => {
        if (current) {
            sections.push({
                heading: current.heading,
                body: current.lines.join('\n').trim(),
            })
        }
    }

    for (const line of body.replace(/\r\n/g, '\n').split('\n')) {
        if (/^\s*(```|~~~)/.test(line)) {
            inFence = !inFence
        }
        const match = inFence ? null : line.match(/^##\s+(.+?)\s*#*\s*$/)
        if (match) {
            flush()
            current = { heading: match[1], lines: [] }
        } else if (current) {
            current.lines.push(line)
        } else {
            introLines.push(line)
        }
    }
    flush()

    return {
        intro: introLines.join('\n').trim(),
        // a heading with nothing under it is a placeholder, so it isn't shown
        sections: sections.filter((section) => section.body.length > 0),
    }
}
