import type { ImageKey } from './images'

export type Picture = { image: ImageKey; alt: string }
export type Item = { title: string; text: string }
export type Block = { heading: string; intro: string; items: Item[] }
export type Meta = { title: string; description: string }
/** Each string is kept together on one line where it fits. */
export type Heading = string | string[]
export type Contact = { heading: Heading; text: string }

export type Service = {
  id: string
  title: string
  lead: string
  /** Signs that this service would help. */
  when: string[]
  includes: Item[]
  /** Slug of a case study that shows this kind of work. */
  example?: string
}

export type Case = {
  slug: string
  name: string
  meta: Meta
  /** Text on the home page. */
  summary: string
  card: Picture
  lead: string
  facts: { label: string; value: string; href?: string }[]
  main: Picture
  blocks: Block[]
  phone?: Picture & { heading: string; text: string }
  second?: Picture & { heading: string; text: string }
}

export type Content = {
  ui: {
    skip: string; menu: string; otherLang: string; services: string; work: string; about: string; contact: string
    features: string; steps: string; readCase: string; allWork: string; seeAll: string; seeServices: string; goodFit: string; example: string; nextCase: string
    home: string; siteLinks: string; forManagers: string
  }
  home: {
    meta: Meta; heading: Heading; lead: string; button: string
    screen: Picture; phone: Picture; caption: string
    workHeading: string; services: Block
    about: { heading: string; text: string[] }; contact: Contact
  }
  property: {
    meta: Meta; heading: Heading; lead: string; button: string
    screen: Picture; caption: string; features: Block; steps: Block; contact: Contact
  }
  services: { meta: Meta; heading: string; lead: string; list: Service[]; steps: Block; questions: Block; contact: Contact }
  work: { meta: Meta; heading: string; lead: string; contact: Contact }
  caseContact: Contact
  cases: Case[]
}
