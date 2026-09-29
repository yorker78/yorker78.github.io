import skills from '../assets/data/skills.json'

// Keyed by icon class rather than skill name because work.json carries its
// own copy of each skill's className instead of looking it up here.
const darkInvert = new Set(
    skills.filter((skill) => skill.darkInvert).map((skill) => skill.className)
)

/** Icon classes for a skill chip, flagging icons too dark for dark mode. */
export const skillIconClass = (className: string): string =>
    darkInvert.has(className)
        ? `${className} colored dark-invert`
        : `${className} colored`
