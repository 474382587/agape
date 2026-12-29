import Image from 'next/image'
import type { ReactNode } from 'react'
import { content } from '@/content'
import { images } from '@/content/images'
import { path, site, type Lang } from '@/content/site'
import { Logo } from './Logo'
import type { Block, Contact as ContactText, Heading as HeadingText, Picture as PictureData } from '@/content/types'

export function Heading({ text }: { text: HeadingText }) {
  if (typeof text === 'string') return text
  return text.map((part) => <span className="nb" key={part}>{part}</span>)
}

export function Picture({ image, alt, className, priority }: PictureData & { className?: string; priority?: boolean }) {
  return <Image src={images[image]} alt={alt} className={className} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} />
}

export function Split({ block, id, ordered, link }: { block: Block; id?: string; ordered?: boolean; link?: { label: string; href: string } }) {
  const List = ordered ? 'ol' : 'ul'
  return (
    <section className="split" id={id}>
      <div className="side">
        <h2>{block.heading}</h2>
        <p>{block.intro}</p>
        {link && <p><a href={link.href}>{link.label}</a></p>}
      </div>
      <List className="list">
        {block.items.map((item) => (
          <li key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </List>
    </section>
  )
}

function Contact({ heading, text }: ContactText) {
  return (
    <section className="contact" id="contact">
      <h2><Heading text={heading} /></h2>
      <p>{text}</p>
      <ul>
        <li><a href={`tel:${site.phoneLink}`}>{site.phone}</a></li>
        <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
      </ul>
    </section>
  )
}

type PageProps = {
  lang: Lang
  /** This page's path without the language, such as /work/ctoc/ */
  current: string
  links: { label: string; href: string }[]
  contact: ContactText
  children: ReactNode
}

export function Page({ lang, current, links, contact, children }: PageProps) {
  const { ui } = content[lang]
  const other: Lang = lang === 'en' ? 'zh' : 'en'
  return (
    <>
      <a className="skip" href="#main">{ui.skip}</a>
      <header className="top wrap">
        <a className="name" href={path(lang)}><Logo /></a>
        <nav aria-label={ui.menu}>
          {links.map((link) => <a key={link.href} href={link.href} aria-current={link.href === path(lang, current) ? 'page' : undefined}>{link.label}</a>)}
          <a className="keep" href={path(other, current)} lang={other}>{ui.otherLang}</a>
          <a className="keep cta" href="#contact">{ui.contact}</a>
        </nav>
      </header>
      <main id="main" className="wrap">
        {children}
        <Contact {...contact} />
      </main>
      <footer className="wrap">
        <span>© {new Date().getFullYear()} {site.legalName}, Vancouver, BC</span>
        <nav aria-label={ui.siteLinks}>
          <a href={path(lang)}>{ui.home}</a>
          <a href={path(lang, '/services/')}>{ui.services}</a>
          <a href={path(lang, '/work/')}>{ui.work}</a>
          <a href={path(lang, '/property-management/')}>{ui.forManagers}</a>
        </nav>
      </footer>
    </>
  )
}
