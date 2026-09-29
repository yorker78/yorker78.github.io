import work from '../assets/data/work.json'
import type { SkillData } from '../pages/Projects'
import { slugify } from './route'

export interface WorkData {
    previewTitle: string
    title: string
    subtitle: string
    linkURL: string
    linkText: string
    img: string
    skills: SkillData[]
    team: string
    role: string
    startDate: string
    endDate: string
    summary: string
    // URL name, from the preview title: #/work/<slug>
    slug: string
}

export const jobs: readonly WorkData[] = work.map((job) => ({
    ...job,
    slug: slugify(job.previewTitle),
}))
