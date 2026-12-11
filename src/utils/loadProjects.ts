import { parseFrontmatter } from './frontmatter'
import skills from '../assets/data/skills.json'
import { splitSections } from './sections'
import { slugify } from './route'
import type { ProjectSection } from './sections'
import type { SkillData } from '../pages/Projects'

interface ProjectFrontmatter {
    name: string
    subtitle: string
    highlight?: string
    skills: string[]
    context: string
    timeFrame: string
    teamSize: string
    role: string
    thumbnail?: string
    linkText?: string
    linkURL?: string
    draft?: boolean
}

export interface LoadedProject {
    name: string
    // URL name, from the project name: #/projects/<slug>
    slug: string
    subtitle: string
    highlight: string
    skills: SkillData[]
    context: string
    timeFrame: string
    teamSize: string
    role: string
    img: string
    linkText: string
    linkURL: string
    intro: string
    sections: ProjectSection[]
}

// _template.md (and anything else starting with an underscore) is skipped
const files = import.meta.glob(
    ['../assets/data/projects/*.md', '!../assets/data/projects/_*.md'],
    { query: '?raw', import: 'default', eager: true }
) as Record<string, string>

const lookUpSkill = (name: string, file: string): SkillData => {
    const found = skills.find(
        (skill) => skill.name.toLowerCase() === name.toLowerCase()
    )
    if (!found) {
        console.warn(`${file}: "${name}" is not in skills.json`)
        return { name, className: '' }
    }
    return { name: found.name, className: found.className }
}

export const loadProjects = (): LoadedProject[] =>
    Object.entries(files)
        // files are named 00_name.md, 01_name.md, ... so this is page order
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([file, raw]) => {
            const { attributes, body } =
                parseFrontmatter<ProjectFrontmatter>(raw)
            const { intro, sections } = splitSections(body)
            return {
                draft: !!attributes.draft,
                project: {
                    name: attributes.name,
                    slug: slugify(attributes.name),
                    subtitle: attributes.subtitle,
                    highlight: attributes.highlight ?? '',
                    skills: (attributes.skills ?? []).map((name) =>
                        lookUpSkill(name, file)
                    ),
                    context: attributes.context,
                    timeFrame: attributes.timeFrame,
                    teamSize: attributes.teamSize,
                    role: attributes.role,
                    img: attributes.thumbnail ?? '',
                    linkText: attributes.linkText ?? '',
                    linkURL: attributes.linkURL ?? '',
                    intro,
                    sections,
                },
            }
        })
        // drafts show up while running `npm run dev`, never in a build
        .filter(({ draft }) => !draft || import.meta.env.DEV)
        .map(({ project }) => project)

export const projects: readonly LoadedProject[] = loadProjects()
