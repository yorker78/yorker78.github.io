export interface ParsedFile<T> {
    attributes: T
    body: string
}

// Turns "value", 'value', or a bare scalar into a JS value. Arrays are
// only supported as inline `[a, b, c]` (each item run through the same
// scalar rule) or as a multi-line `-` list under a bare `key:` line.
const parseScalar = (raw: string): string | boolean | number => {
    const value = raw.trim()
    if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
    ) {
        return value.slice(1, -1)
    }
    if (value === 'true') return true
    if (value === 'false') return false
    if (value !== '' && !Number.isNaN(Number(value))) return Number(value)
    return value
}

const parseInlineArray = (raw: string): string[] =>
    raw
        .slice(raw.indexOf('[') + 1, raw.lastIndexOf(']'))
        .split(',')
        .map((item) => item.trim())
        .filter((item) => item.length > 0)
        .map((item) => String(parseScalar(item)))

/**
 * Minimal YAML-subset frontmatter parser: `---` delimited block of
 * `key: value` pairs (plus inline `[a, b, c]` arrays and multi-line `-`
 * lists), followed by the rest of the file as `body`. Good enough for
 * this site's project files; not a general YAML parser.
 */
export const parseFrontmatter = <T>(raw: string): ParsedFile<T> => {
    const normalized = raw.replace(/\r\n/g, '\n')
    if (!normalized.startsWith('---\n')) {
        return { attributes: {} as unknown as T, body: normalized.trim() }
    }

    const closeIndex = normalized.indexOf('\n---', 4)
    if (closeIndex === -1) {
        return { attributes: {} as unknown as T, body: normalized.trim() }
    }

    const frontmatterBlock = normalized.slice(4, closeIndex)
    const body = normalized.slice(closeIndex + 4).replace(/^\n/, '')

    const attributes: Record<string, unknown> = {}
    const lines = frontmatterBlock.split('\n')
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i]
        const match = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/)
        if (!match) continue
        const [, key, rest] = match

        if (rest.trim().startsWith('[')) {
            attributes[key] = parseInlineArray(rest)
            continue
        }
        if (rest.trim() === '') {
            // possible multi-line list on the following indented `-` lines
            const items: string[] = []
            while (i + 1 < lines.length && /^\s*-\s+/.test(lines[i + 1])) {
                i++
                items.push(
                    String(parseScalar(lines[i].replace(/^\s*-\s+/, '')))
                )
            }
            attributes[key] = items.length > 0 ? items : ''
            continue
        }
        attributes[key] = parseScalar(rest)
    }

    return { attributes: attributes as unknown as T, body: body.trim() }
}
