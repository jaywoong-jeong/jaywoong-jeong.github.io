import type { ReactNode } from 'react'
import {
  Anchor,
  BookOpen,
  Code,
  Database,
  FileText,
  Link as LinkIcon,
  Trophy,
} from 'lucide-react'
import { PUBLICATIONS, type Publication } from '../data'

export const metadata = {
  title: 'Publications',
  description: 'Publications by Jaywoong Jeong.',
}

const OWNER = 'Jaywoong Jeong'

const LINK_ICONS: Record<string, typeof LinkIcon> = {
  'Project Page': LinkIcon,
  Website: LinkIcon,
  Paper: FileText,
  PDF: FileText,
  OpenReview: BookOpen,
  Code: Code,
  Dataset: Database,
  DOI: Anchor,
}

const LINK_LABELS: Record<string, string> = {
  'Project Page': 'Project',
  Dataset: 'Data',
}

const accentLink =
  'text-[#704760] underline-offset-4 hover:underline dark:text-[#c9a3bb]'
const plainLink =
  'underline-offset-4 hover:text-[#704760] hover:underline dark:hover:text-[#c9a3bb]'

function external(url: string) {
  return url.startsWith('http')
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {}
}

function Description({ children }: { children: ReactNode }) {
  return (
    <div className="text-sm text-zinc-600 dark:text-zinc-400">{children}</div>
  )
}

function Award({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#8a5900] dark:text-amber-400">
      <Trophy className="h-3 w-3 text-[#d4a017]" aria-hidden="true" />
      {children}
    </span>
  )
}

function Authors({ authors }: { authors: string[] }) {
  return (
    <>
      {authors.map((author, index) => {
        const name = author.replace(/[\*†]/g, '').trim()
        const marks = author.slice(name.length).trim()
        return (
          <span key={`${author}-${index}`}>
            {name === OWNER ? (
              <b className="font-semibold text-zinc-900 dark:text-zinc-100">
                {name}
              </b>
            ) : (
              <span>{name}</span>
            )}
            {marks}
            {index < authors.length - 1 ? ', ' : ''}
          </span>
        )
      })}
    </>
  )
}

function PublicationEntry({
  publication,
  label,
}: {
  publication: Publication
  label: string
}) {
  const venue = publication.venue
    ? `${publication.venue}${publication.venueShort ? ` (${publication.venueShort})` : ''}`
    : undefined
  const links = [
    ...(publication.link && publication.link !== '#'
      ? [{ label: 'Paper', url: publication.link }]
      : []),
    ...(publication.links ?? []),
  ]

  return (
    <div className="grid grid-cols-[2.25rem_minmax(0,1fr)] items-baseline gap-x-5 text-[0.95rem] leading-relaxed text-zinc-800 dark:text-zinc-200">
      <span className="text-right font-mono text-xs text-zinc-400 tabular-nums dark:text-zinc-500">
        [{label}]
      </span>
      <div className="min-w-0 space-y-1">
        <div className="font-semibold text-zinc-900 dark:text-zinc-100">
          {publication.title}
        </div>
        <Description>
          <Authors authors={publication.authors} />
        </Description>
        {venue && (
          <Description>
            <i>
              {publication.venueUrl ? (
                <a
                  href={publication.venueUrl}
                  {...external(publication.venueUrl)}
                  className={plainLink}
                >
                  {venue}
                </a>
              ) : (
                venue
              )}
              {publication.cvType !== 'preprint' &&
                publication.cvType !== 'manuscript' &&
                publication.year &&
                `. ${publication.year}.`}
            </i>
          </Description>
        )}
        {(links.length > 0 || publication.award) && (
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 pt-1 text-xs">
            {links.map((link) => {
              const Icon = LINK_ICONS[link.label] ?? LinkIcon
              return (
                <a
                  key={`${publication.id}-${link.label}`}
                  href={link.url}
                  {...external(link.url)}
                  className={`inline-flex items-center gap-1 whitespace-nowrap ${accentLink}`}
                >
                  <Icon className="h-3 w-3" aria-hidden="true" />
                  {LINK_LABELS[link.label] ?? link.label}
                </a>
              )
            })}
            {publication.award && <Award>{publication.award}</Award>}
          </div>
        )}
      </div>
    </div>
  )
}

export default function PublicationsPage() {
  const papers = PUBLICATIONS.filter((publication) => publication.cvType)

  return (
    <main className="max-w-3xl pb-12">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Publications
        </h1>
      </header>

      <div className="mt-8 space-y-7">
        {papers.map((publication, index) => (
          <PublicationEntry
            key={publication.id}
            publication={publication}
            label={publication.code ?? String(papers.length - index)}
          />
        ))}
      </div>
    </main>
  )
}
