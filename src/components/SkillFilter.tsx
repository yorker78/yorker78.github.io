import { useState } from 'react'
import type { SkillData } from '../pages/Projects'
import { skillIconClass } from '../utils/skillIcon'

// Same groups and order as the resume's skill lines. Tool chips (editors,
// linters, package managers) stay on the cards but not in the filter.
const GROUPS: readonly (readonly [string, readonly string[]])[] = [
    [
        'Languages',
        [
            'Java',
            'TypeScript',
            'JavaScript',
            'Python',
            'C++',
            'SQL',
            'HTML',
            'CSS',
        ],
    ],
    [
        'Machine Learning',
        [
            'Scikit-Learn',
            'PyTorch',
            'Keras',
            'Pandas',
            'NumPy',
            'Polars',
            'Seaborn',
            'MatPlotLib',
            'Jupyter Notebook',
        ],
    ],
    [
        'Back-End',
        [
            'Spring Boot',
            'FastAPI',
            'SQLModel',
            'SQLAlchemy',
            'Flask',
            'Node Express',
            'GraphQL',
            'Prisma',
        ],
    ],
    ['Databases', ['PostgreSQL', 'MySQL', 'MongoDB', 'SQLite']],
    [
        'Front-End',
        [
            'React',
            'React Native',
            'Expo Router',
            'Vite',
            'Electron',
            'Storybook',
            'Phaser',
            'BeerCSS',
        ],
    ],
    [
        'DevOps',
        [
            'Docker',
            'Kubernetes',
            'Talos',
            'Proxmox',
            'Terraform',
            'Flux',
            'Prometheus',
            'Grafana',
            'GitLab CI',
            'Linux', // short; fills row 2 so DevOps fits 3 rows
            'GitHub Actions',
            'Forgejo',
            'Google Cloud',
            'TailScale',
        ],
    ],
    [
        'Testing & Tools',
        [
            'PyTest',
            'JUnit',
            'Cucumber',
            'Vitest',
            'Stryker',
            'GTest',
            'Claude Code',
        ],
    ],
]
const HIDDEN = new Set(['npm', 'ESLint', 'Prettier', 'CLion', 'CMake', 'Maven'])
const GROUPED = new Set(GROUPS.flatMap(([, names]) => names))

interface SkillFilterProps {
    skills: readonly SkillData[]
    activeSkills: ReadonlySet<string>
    onToggleSkill: (skillName: string) => void
    // select (true) or clear (false) a whole group at once
    onSetSkills: (skillNames: readonly string[], on: boolean) => void
}

// Collapsed by default on a phone, where the chips run several screens.
// Only phones can collapse it (CSS), so turning one sideways still shows it.
const startOpen = () => !window.matchMedia('(max-width: 600px)').matches

const SkillFilter = (props: SkillFilterProps) => {
    const { skills, activeSkills, onToggleSkill, onSetSkills } = props
    const [open, setOpen] = useState(startOpen)
    const byName = new Map(skills.map((skill) => [skill.name, skill]))
    // a new skill not yet given a group still shows up, under Other
    const other = skills
        .filter((s) => !GROUPED.has(s.name) && !HIDDEN.has(s.name))
        .map((s) => s.name)
    const groups = [...GROUPS, ['Other', other] as const]

    return (
        <fieldset className='round'>
            <legend>Filter by Skill</legend>
            <button
                className='s border small round'
                aria-expanded={open}
                onClick={() => {
                    setOpen(!open)
                }}>
                <i aria-hidden>{open ? 'expand_less' : 'filter_list'}</i>
                <span>
                    {open ? 'Hide filters' : 'Show filters'}
                    {activeSkills.size > 0 && ` (${activeSkills.size} on)`}
                </span>
            </button>
            <div className={open ? 'skill-groups' : 'skill-groups closed'}>
                {groups.map(([label, names]) => {
                    const present = names.flatMap(
                        (name) => byName.get(name) ?? []
                    )
                    if (present.length === 0) return null
                    const allOn = present.every((skill) =>
                        activeSkills.has(skill.name)
                    )
                    return (
                        <div key={label} className='skill-group'>
                            {/* selects the whole group, or clears it once
                                every chip in it is on */}
                            <button
                                className={
                                    allOn
                                        ? 'chip round tiny-margin secondary group-label'
                                        : 'chip round tiny-margin secondary-border secondary-text group-label'
                                }
                                aria-pressed={allOn}
                                title={
                                    allOn
                                        ? `Clear ${label}`
                                        : `Select all ${label}`
                                }
                                onClick={() => {
                                    onSetSkills(
                                        present.map((skill) => skill.name),
                                        !allOn
                                    )
                                }}>
                                <span>{label}</span>
                                <i className='small' aria-hidden>
                                    {allOn ? 'remove' : 'add'}
                                </i>
                            </button>
                            <div>
                                {present.map((skill) => {
                                    const skillActive = activeSkills.has(
                                        skill.name
                                    )
                                    const buttonClass = skillActive
                                        ? 'chip round fill tiny-margin'
                                        : 'chip round tiny-margin'
                                    return (
                                        <button
                                            key={`filter-${skill.name}`}
                                            className={buttonClass}
                                            aria-pressed={skillActive}
                                            onClick={() => {
                                                onToggleSkill(skill.name)
                                            }}>
                                            <i
                                                className={skillIconClass(
                                                    skill.className
                                                )}
                                            />
                                            <span>{skill.name}</span>
                                        </button>
                                    )
                                })}
                            </div>
                        </div>
                    )
                })}
            </div>
        </fieldset>
    )
}

export default SkillFilter
