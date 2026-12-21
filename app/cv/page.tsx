import type { ReactNode } from 'react'
import {
  Anchor,
  BookOpen,
  Code,
  Database,
  FileText,
  Globe,
  Link as LinkIcon,
  Mail,
  Trophy,
} from 'lucide-react'
import { PUBLICATIONS, type Publication } from '../data'
import { ObfuscatedEmailLink } from '@/components/ObfuscatedEmailLink'
import {
  CV_ACTIVITIES,
  CV_AWARDS,
  CV_COLLABORATIONS,
  CV_EDUCATION,
  CV_PROFESSIONAL,
  CV_RESEARCH,
  type CVAward,
  type CVExperience,
} from './cv-data'

export const metadata = {
  title: 'CV',
  description: 'Curriculum vitae of Jaywoong Jeong.',
}

const OWNER = 'Jaywoong Jeong'

const PUBLICATION_GROUPS: {
  heading: string
  types: NonNullable<Publication['cvType']>[]
}[] = [
  { heading: 'Preprints', types: ['preprint'] },
  { heading: 'Conference Papers & Posters', types: ['conference', 'poster'] },
  { heading: 'Workshop Papers', types: ['workshop'] },
  { heading: 'Manuscripts in Preparation', types: ['manuscript'] },
]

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

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="mb-4 text-3xl font-normal tracking-tight text-zinc-800 dark:text-zinc-100">
        {title}
      </h2>
      <div className="space-y-6">{children}</div>
    </section>
  )
}

// PDF-style row: heading on the left, date flush right on the same line.
function Entry({
  heading,
  date,
  children,
}: {
  heading: ReactNode
  date?: ReactNode
  children?: ReactNode
}) {
  return (
    <div className="text-[0.95rem] leading-relaxed text-zinc-800 dark:text-zinc-200">
      <div className="flex items-baseline justify-between gap-4">
        <div className="min-w-0">{heading}</div>
        {date && (
          <div className="shrink-0 text-xs whitespace-nowrap text-zinc-500 tabular-nums dark:text-zinc-400">
            {date}
          </div>
        )}
      </div>
      {children}
    </div>
  )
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

function Topic({
  children,
  secondary,
}: {
  children: ReactNode
  secondary?: boolean
}) {
  return (
    <strong
      className={`rounded-[0.2em] [box-decoration-break:clone] px-[0.18em] font-semibold print:[print-color-adjust:exact] ${
        secondary
          ? 'bg-[#f0e6ed] text-[#654059] dark:bg-[#3a2733] dark:text-[#e3c6d8]'
          : 'bg-[#e6efe6] text-[#365643] dark:bg-[#22332a] dark:text-[#bfdcc8]'
      }`}
    >
      {children}
    </strong>
  )
}

function ExperienceEntry({ experience }: { experience: CVExperience }) {
  return (
    <Entry
      date={experience.year}
      heading={
        <>
          {experience.institutionUrl ? (
            <a
              href={experience.institutionUrl}
              {...external(experience.institutionUrl)}
              className={`font-semibold ${plainLink}`}
            >
              {experience.institution}
            </a>
          ) : (
            <b className="font-semibold">{experience.institution}</b>
          )}
          {experience.location && `, ${experience.location}`}
        </>
      }
    >
      {(experience.position || experience.group) && (
        <div className="italic">
          {experience.position}
          {experience.position && experience.group && ', '}
          {experience.groupUrl ? (
            <a
              href={experience.groupUrl}
              {...external(experience.groupUrl)}
              className={plainLink}
            >
              {experience.group}
            </a>
          ) : (
            experience.group
          )}
        </div>
      )}
      {experience.advisors && (
        <Description>
          Advisor: {experience.advisors.join(', ')}
          {experience.mentor && ` · Mentor: ${experience.mentor}`}
        </Description>
      )}
      <Description>{experience.description}</Description>
    </Entry>
  )
}

function AwardEntry({ award }: { award: CVAward }) {
  return (
    <Entry
      date={award.year}
      heading={
        <span className="font-semibold">
          {award.url ? (
            <a href={award.url} {...external(award.url)} className={plainLink}>
              {award.name}
            </a>
          ) : (
            award.name
          )}
        </span>
      }
    >
      {award.description && <Description>{award.description}</Description>}
    </Entry>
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
  number,
}: {
  publication: Publication
  number: number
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
    <div className="relative text-[0.95rem] leading-relaxed text-zinc-800 sm:pl-0 dark:text-zinc-200">
      <span className="text-xs text-zinc-500 tabular-nums sm:absolute sm:top-1 sm:-left-7 sm:w-5 sm:text-right dark:text-zinc-400">
        <span className="sm:hidden">[</span>
        {number}
        <span className="sm:hidden">] </span>
      </span>
      <span className="font-semibold text-zinc-900 dark:text-zinc-100">
        {publication.title}
      </span>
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
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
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
  )
}

export default function CVPage() {
  const groups = PUBLICATION_GROUPS.map((group) => ({
    ...group,
    papers: PUBLICATIONS.filter(
      (publication) =>
        publication.cvType && group.types.includes(publication.cvType),
    ),
  })).filter((group) => group.papers.length > 0)

  // Papers are numbered in descending order across all groups.
  let paperNumber = groups.reduce((sum, group) => sum + group.papers.length, 0)

  return (
    <main className="max-w-3xl pb-12">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {OWNER}
        </h1>
        <p className="mt-4 leading-relaxed text-zinc-700 dark:text-zinc-300">
          I build AI that helps groups of people decide well together. I study{' '}
          <Topic>plural and dynamic alignment</Topic> for democratic decisions
          and <Topic secondary>human–AI teams</Topic> for organizational
          decisions, combining human–computer interaction, reinforcement
          learning, and computational social science.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <ObfuscatedEmailLink label="Email" className={plainLink} />
            </span>
            <span aria-hidden="true">·</span>
            <a
              href="https://jaywoong-jeong.github.io"
              className={`inline-flex items-center gap-1.5 ${plainLink}`}
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              jaywoong-jeong.github.io
            </a>
          </div>
          <a
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 font-medium ${accentLink}`}
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            CV PDF
          </a>
        </div>
        <hr className="mt-6 border-zinc-200 dark:border-zinc-800" />
      </header>

      <Section title="Education">
        {CV_EDUCATION.map((degree) => (
          <Entry
            key={degree.degree}
            date={degree.years}
            heading={<span className="font-semibold">{degree.degree}</span>}
          >
            <div>
              {degree.institution}, {degree.location}
              {degree.crossRegistration &&
                ` · ${degree.crossRegistration.institution}, ${degree.crossRegistration.location} (cross-registration)`}
            </div>
            {degree.majorDetail && (
              <Description>{degree.majorDetail}</Description>
            )}
            {degree.advisor && (
              <Description>Advisor: {degree.advisor}</Description>
            )}
            {degree.description && (
              <Description>{degree.description}</Description>
            )}
          </Entry>
        ))}
      </Section>

      <Section title="Research Experience">
        {CV_RESEARCH.map((experience) => (
          <ExperienceEntry
            key={`${experience.group}-${experience.year}`}
            experience={experience}
          />
        ))}
      </Section>

      <Section title="Research Collaborations">
        {CV_COLLABORATIONS.map((experience) => (
          <ExperienceEntry
            key={experience.institution}
            experience={experience}
          />
        ))}
      </Section>

      <Section title="Publications">
        <Description>
          Publication name: {OWNER} · * Equal contribution
        </Description>
        {groups.map((group) => (
          <div key={group.heading} className="space-y-5">
            <h3 className="pt-2 text-xl font-light text-zinc-700 dark:text-zinc-300">
              {group.heading}
            </h3>
            {group.papers.map((publication) => (
              <PublicationEntry
                key={publication.id}
                publication={publication}
                number={paperNumber--}
              />
            ))}
          </div>
        ))}
      </Section>

      <Section title="Honors, Awards & Grants">
        {CV_AWARDS.map((award) => (
          <AwardEntry key={`${award.year}-${award.name}`} award={award} />
        ))}
      </Section>

      <Section title="Professional Experience">
        {CV_PROFESSIONAL.map((experience) => (
          <ExperienceEntry
            key={experience.institution}
            experience={experience}
          />
        ))}
      </Section>

      <Section title="Extracurricular Activities">
        {CV_ACTIVITIES.map((activity) => (
          <AwardEntry key={activity.name} award={activity} />
        ))}
      </Section>
    </main>
  )
}
