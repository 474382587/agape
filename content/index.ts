import { en } from './en'
import { zh } from './zh'
import type { Lang } from './site'

export const content = { en, zh }
export const getCase = (lang: Lang, slug: string) => content[lang].cases.find((c) => c.slug === slug)
