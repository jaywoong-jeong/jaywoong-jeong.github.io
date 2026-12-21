'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { Spotlight } from '@/components/ui/spotlight'
import { ObfuscatedEmailLink } from '@/components/ObfuscatedEmailLink'
import {
  INDUSTRY_EXPERIENCE,
  PROJECTS,
  PUBLICATIONS,
  RESEARCH_COLLABORATIONS,
  RESEARCH_EXPERIENCE,
} from './data'

const LINKS = {
  kaist: 'https://www.kaist.ac.kr/en/',
  takyeon: 'https://takyeonlee.com/',
  asuman: 'https://asu.mit.edu/',
  seering: 'https://joseph.seering.org/index.html',
  johan: 'https://mitsloan.mit.edu/faculty/directory/johan-chu',
}

const VARIANTS_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
}

const VARIANTS_SECTION = {
  hidden: { opacity: 0, y: 20, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

const TRANSITION_SECTION = { duration: 0.3 }

const emphasis = 'font-medium text-zinc-900 dark:text-zinc-100'

const textLink =
  'underline decoration-zinc-300 underline-offset-4 transition-colors hover:text-zinc-950 dark:decoration-zinc-700 dark:hover:text-zinc-100'

function Section({
  id,
  title,
  action,
  children,
}: {
  id: string
  title: string
  action?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <motion.section
      id={id}
      variants={VARIANTS_SECTION}
      transition={TRANSITION_SECTION}
      className="scroll-mt-10"
    >
      <div className="mb-7 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 className="text-lg font-medium sm:text-xl">{title}</h2>
        {action}
      </div>
      {children}
    </motion.section>
  )
}

function InstitutionLogos({
  logos,
}: {
  logos?: { label: string; domain: string; src?: string }[]
}) {
  if (!logos?.length) return null

  return (
    <div className="flex w-16 shrink-0 flex-col gap-2 sm:w-20">
      {logos.map((logo) => (
        <div
          key={`${logo.domain}-${logo.label}`}
          title={logo.label}
          className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-zinc-200/70 sm:h-20 sm:w-20 dark:bg-zinc-900 dark:ring-zinc-700/70"
        >
          <Image
            src={
              logo.src ||
              `https://www.google.com/s2/favicons?domain=${logo.domain}&sz=128`
            }
            alt={`${logo.label} logo`}
            width={60}
            height={60}
            className="h-12 w-12 object-contain sm:h-[60px] sm:w-[60px]"
          />
        </div>
      ))}
    </div>
  )
}

// Compact inline citation tag like [C1], [W4] with hover title tooltip.
function Cite({ id }: { id: string }) {
  const publication = PUBLICATIONS.find((item) => item.id === id)
  if (!publication?.code) return null
  const projectPageUrl = publication.links?.find(
    (item) => item.label === 'Project Page',
  )?.url
  const fallbackHref =
    (publication.link !== '#' && publication.link) ||
    publication.links?.[0]?.url ||
    publication.venueUrl
  const href =
    publication.cvType === 'workshop'
      ? publication.venueUrl || fallbackHref
      : publication.cvType === 'conference'
        ? projectPageUrl || fallbackHref
        : fallbackHref
  const venue =
    publication.featuredVenue ??
    (publication.venueShort
      ? `${publication.venueShort} ${publication.year}`
      : `${publication.venue}${publication.year ? ` ${publication.year}` : ''}`)
  const tooltip = `${publication.title} (${venue})`
  const className =
    'ml-1 inline-block font-mono text-xs text-[#704760] underline-offset-4 transition-colors hover:underline dark:text-[#c9a3bb]'
  if (!href) {
    return (
      <span title={tooltip} className={className}>
        [{publication.code}]
      </span>
    )
  }
  return (
    <a
      href={href}
      {...externalProps(href)}
      title={tooltip}
      className={className}
    >
      [{publication.code}]
    </a>
  )
}

function externalProps(url?: string) {
  return url?.startsWith('http')
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {}
}

// "TeamGym: A Gym for ..." -> "TeamGym"; titles without a colon stay whole.
function shortTitle(title: string) {
  const [head, ...rest] = title.split(': ')
  return rest.length && head.length <= 24 ? (
    <>
      {head}
      <span className="font-normal text-zinc-500 dark:text-zinc-400">
        : {rest.join(': ')}
      </span>
    </>
  ) : (
    title
  )
}

const SELECTED_PUBLICATION_ORDER = [
  'pub-teamgym-2026',
  'pub-let-them-speak-2026',
  'pub-tides-2026',
]

function Publications() {
  const selectedPublications = SELECTED_PUBLICATION_ORDER.map((id) =>
    PUBLICATIONS.find((publication) => publication.id === id),
  ).filter((publication): publication is (typeof PUBLICATIONS)[number] =>
    Boolean(publication?.selected),
  )

  return (
    <Section
      id="publications"
      title="Selected Publications"
      action={
        <Link
          href="/publications"
          className="inline-flex items-center gap-1 text-sm text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          View all publications <span aria-hidden="true">→</span>
        </Link>
      }
    >
      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {selectedPublications.map((publication) => {
          const href =
            (publication.link !== '#' && publication.link) ||
            publication.links?.[0]?.url ||
            publication.venueUrl
          const links = [
            ...(publication.link && publication.link !== '#'
              ? [{ label: 'Paper', url: publication.link }]
              : []),
            ...(publication.links ?? []).filter(
              (link) => link.label !== 'DOI' && link.label !== 'OpenReview',
            ),
          ]
          return (
            <motion.li
              key={publication.id}
              variants={VARIANTS_SECTION}
              transition={TRANSITION_SECTION}
              className="group flex flex-col"
            >
              <a
                href={href}
                {...externalProps(href)}
                className="block overflow-hidden rounded-lg ring-1 ring-zinc-200 transition-shadow group-hover:shadow-md dark:ring-zinc-800"
              >
                <div className="relative aspect-[16/9] bg-white">
                  <Image
                    src={
                      publication.featuredImage ||
                      publication.image ||
                      '/next.svg'
                    }
                    alt={`${publication.title} figure`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                    className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              </a>
              <div className="mt-4 flex flex-1 flex-col">
                <h3 className="leading-snug font-semibold text-zinc-900 dark:text-zinc-100">
                  <a
                    href={href}
                    {...externalProps(href)}
                    className="hover:text-zinc-600 dark:hover:text-zinc-300"
                  >
                    {publication.featuredTitle ? (
                      <>
                        {publication.featuredTitle[0]}
                        <span className="font-normal text-zinc-500 dark:text-zinc-400">
                          {publication.featuredTitle[1]}
                        </span>
                      </>
                    ) : (
                      shortTitle(publication.title)
                    )}
                  </a>
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {publication.authors.map((author, index) => (
                    <span key={`${publication.id}-${author}-${index}`}>
                      <span
                        className={
                          author.replace(/[\*†]/g, '').trim() ===
                            'Jaywoong Jeong'
                            ? 'font-medium text-zinc-900 dark:text-zinc-100'
                            : undefined
                        }
                      >
                        {author}
                      </span>
                      {index < publication.authors.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                </p>
                <div className="mt-auto pt-3">
                  <p className="text-xs font-medium text-zinc-500 italic dark:text-zinc-400">
                    {publication.featuredVenue ??
                      `${publication.venueShort ?? publication.venue} ${publication.year}`}
                  </p>
                  {links.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs">
                      {links.map((link) => (
                        <a
                          key={`${publication.id}-${link.label}`}
                          href={link.url}
                          {...externalProps(link.url)}
                          className={`${textLink} text-zinc-500 dark:text-zinc-400`}
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.li>
          )
        })}
      </ul>
    </Section>
  )
}

function SelectedProjects() {
  const selectedProjects = PROJECTS.filter((project) => project.selected)

  return (
    <Section
      id="selected-projects"
      title="Selected Projects"
      action={
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 text-sm text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          View all projects <span aria-hidden="true">→</span>
        </Link>
      }
    >
      <ul className="grid gap-4 md:grid-cols-3">
        {selectedProjects.map((project) => (
          <motion.li
            key={project.id}
            variants={VARIANTS_SECTION}
            transition={TRANSITION_SECTION}
            whileHover={{ y: -3 }}
            className="group overflow-hidden rounded-2xl bg-white ring-1 ring-zinc-200/60 transition-shadow hover:shadow-md dark:bg-zinc-950 dark:ring-zinc-800/70"
          >
            <Link href={`/projects/${project.id}`} className="block h-full">
              <div className="relative aspect-[16/9] overflow-hidden bg-white dark:bg-white">
                <Image
                  src={project.image || '/next.svg'}
                  alt={project.imageAlt || project.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-contain"
                />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="leading-snug font-medium text-zinc-900 dark:text-zinc-100">
                    {project.name}
                  </h3>
                  <span className="shrink-0 text-xs text-zinc-400 tabular-nums">
                    {project.year}
                  </span>
                </div>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.description}
                </p>
              </div>
            </Link>
          </motion.li>
        ))}
      </ul>
    </Section>
  )
}

export default function Personal() {
  return (
    <motion.main
      className="space-y-16"
      variants={VARIANTS_CONTAINER}
      initial="hidden"
      animate="visible"
    >
      <motion.section
        variants={VARIANTS_SECTION}
        transition={TRANSITION_SECTION}
        // Tighter than the default space-y-16 gap before Selected Publications
        className="mb-10"
      >
        <div className="max-w-5xl space-y-4 leading-relaxed text-zinc-600 dark:text-zinc-400">
          <p>
            I&apos;m an undergraduate at{' '}
            <a
              href={LINKS.kaist}
              {...externalProps(LINKS.kaist)}
              className={textLink}
            >
              KAIST
            </a>
            , majoring in Mathematical Sciences and Human–AI Interaction, a
            self-designed major through the{' '}
            <a
              href="https://sts.kaist.ac.kr/en/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-baseline outline-none"
              aria-label="What is STS? KAIST School of Transdisciplinary Studies"
            >
              <abbr
                title="School of Transdisciplinary Studies"
                className="text-zinc-900 no-underline decoration-zinc-300 underline-offset-4 group-hover:underline group-focus:underline dark:text-zinc-100 dark:decoration-zinc-700"
              >
                STS
              </abbr>
              <span
                aria-hidden="true"
                className="inline-block max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 ease-out group-hover:max-w-28 group-hover:opacity-100 group-focus:max-w-28 group-focus:opacity-100"
              >
                <span className="ml-1 text-xs text-zinc-400">
                  (What is STS?)
                </span>
              </span>
            </a>
            . I currently work with{' '}
            <a
              href={LINKS.asuman}
              {...externalProps(LINKS.asuman)}
              className={textLink}
            >
              Asuman Özdağlar
            </a>{' '}
            at MIT and{' '}
            <a
              href={LINKS.takyeon}
              {...externalProps(LINKS.takyeon)}
              className={textLink}
            >
              Tak Yeon Lee
            </a>{' '}
            at KAIST, and previously worked with{' '}
            <a
              href={LINKS.seering}
              {...externalProps(LINKS.seering)}
              className={textLink}
            >
              Joseph Seering
            </a>{' '}
            and{' '}
            <a
              href={LINKS.johan}
              {...externalProps(LINKS.johan)}
              className={textLink}
            >
              Johan Chu
            </a>
            . I use computational methods to build AI that augments people,
            preserves human agency, and enhances their judgment and capability.
            My work focuses on{' '}
            <strong className={emphasis}>human–AI collaboration</strong>, the{' '}
            <strong className={emphasis}>future of work</strong>, and{' '}
            <strong className={emphasis}>democratic decision-making</strong>. I
            pursue this through two connected threads:
          </p>
          <ul className="list-disc space-y-2.5 pl-5">
            <li>
              <strong className={emphasis}>
                Collective intelligence in human–AI teams.
              </strong>{' '}
              I study how groups of people and AI agents share distributed
              information and coordinate decisions, combining longitudinal team
              data
              <Cite id="pub-tides-2026" />,{' '}
              <strong className={emphasis}>
                multi-agent reinforcement learning
              </strong>
              <Cite id="pub-teamgym-2026" />, and human-grounded monitoring
              <Cite id="pub-nemo-2026" />.
            </li>
            <li>
              <strong className={emphasis}>
                Modeling <em className="italic">plural</em> and{' '}
                <em className="italic">dynamic</em> users.
              </strong>{' '}
              I evaluate how faithfully LLMs track shifting public opinion over
              time
              <Cite id="pub-voter-trajectories-2026" /> and simulate people whom
              policies often leave behind
              <Cite id="pub-let-them-speak-2026" />.
            </li>
          </ul>
          <p>
            Outside of research, I secretly pursue theater and stand-up comedy.
            Check out my{' '}
            <Link href="/artist" className={textLink}>
              creative page
            </Link>{' '}
            to see more.
          </p>
        </div>
      </motion.section>

      <Publications />

      <Section id="research-experience" title="Research Experience">
        <ol className="space-y-2">
          {RESEARCH_EXPERIENCE.map((experience) => (
            <motion.li
              key={experience.id}
              variants={VARIANTS_SECTION}
              transition={TRANSITION_SECTION}
              whileHover={{ y: -2 }}
              className="relative overflow-hidden rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200/60 transition-shadow hover:shadow-md dark:bg-zinc-950 dark:ring-zinc-800/70"
            >
              <Spotlight
                size={180}
                className="from-zinc-100 via-zinc-100/70 to-transparent dark:from-zinc-800 dark:via-zinc-900 dark:to-transparent"
              />
              <div className="relative z-10 flex items-start gap-4">
                <InstitutionLogos logos={experience.logos} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                    <div className="min-w-0">
                      <h3 className="font-medium text-zinc-900 dark:text-zinc-100">
                        {experience.link ? (
                          <a
                            href={experience.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="transition-colors hover:text-zinc-600 dark:hover:text-zinc-300"
                          >
                            {experience.institution} ↗
                          </a>
                        ) : (
                          experience.institution
                        )}
                      </h3>
                      <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
                        {experience.role}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm text-zinc-400 tabular-nums">
                      {experience.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                    {experience.mentors && experience.mentors.length > 0 && (
                      <>
                        Mentor{experience.mentors.length > 1 ? 's' : ''}:{' '}
                        {experience.mentors.map((mentor, index) => (
                          <span key={`${experience.id}-${mentor.name}`}>
                            {mentor.link ? (
                              <a
                                href={mentor.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={textLink}
                              >
                                {mentor.name}
                              </a>
                            ) : (
                              mentor.name
                            )}
                            {index < experience.mentors!.length - 1 ? ', ' : ''}
                          </span>
                        ))}
                        <span className="mx-1.5 text-zinc-300 dark:text-zinc-700">
                          |
                        </span>
                      </>
                    )}
                    Advisor:{' '}
                    {experience.advisor.link ? (
                      <a
                        href={experience.advisor.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={textLink}
                      >
                        Prof. {experience.advisor.name}
                      </a>
                    ) : (
                      <>Prof. {experience.advisor.name}</>
                    )}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {experience.summary}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </Section>

      <Section id="research-collaborations" title="Research Collaborations">
        <div className="space-y-2">
          {RESEARCH_COLLABORATIONS.map((collaboration) => (
            <motion.article
              key={collaboration.id}
              variants={VARIANTS_SECTION}
              transition={TRANSITION_SECTION}
              whileHover={{ y: -2 }}
              className="relative overflow-hidden rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200/60 transition-shadow hover:shadow-md dark:bg-zinc-950 dark:ring-zinc-800/70"
            >
              <Spotlight
                size={180}
                className="from-zinc-100 via-zinc-100/70 to-transparent dark:from-zinc-800 dark:via-zinc-900 dark:to-transparent"
              />
              <div className="relative z-10 flex items-start gap-4">
                <InstitutionLogos logos={collaboration.logos} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h3 className="leading-snug font-medium text-zinc-900 dark:text-zinc-100">
                      {collaboration.title}
                    </h3>
                    {collaboration.period && (
                      <span className="shrink-0 text-sm text-zinc-400 tabular-nums">
                        {collaboration.period}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    {collaboration.affiliation} · With{' '}
                    {collaboration.collaborators.join(', ')}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {collaboration.summary}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      <Section id="work-experience" title="Work Experience">
        <ol className="space-y-2">
          {INDUSTRY_EXPERIENCE.map((work) => (
            <motion.li
              key={work.id}
              variants={VARIANTS_SECTION}
              transition={TRANSITION_SECTION}
              whileHover={{ y: -2 }}
              className="relative overflow-hidden rounded-2xl bg-white p-4 shadow-sm ring-1 ring-zinc-200/60 transition-shadow hover:shadow-md dark:bg-zinc-950 dark:ring-zinc-800/70"
            >
              <Spotlight
                size={180}
                className="from-zinc-100 via-zinc-100/70 to-transparent dark:from-zinc-800 dark:via-zinc-900 dark:to-transparent"
              />
              <div className="relative z-10 min-w-0">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div className="min-w-0">
                    <h3 className="font-medium text-zinc-900 dark:text-zinc-100">
                      {work.link && work.link !== '#' ? (
                        <a
                          href={work.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-zinc-600 dark:hover:text-zinc-300"
                        >
                          {work.company} ↗
                        </a>
                      ) : (
                        work.company
                      )}
                    </h3>
                    <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
                      {work.title}
                    </p>
                  </div>
                  <span className="shrink-0 text-sm text-zinc-400 tabular-nums">
                    {work.start} — {work.end}
                  </span>
                </div>
                {work.summary && (
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {work.summary}
                  </p>
                )}
              </div>
            </motion.li>
          ))}
        </ol>
      </Section>

      <SelectedProjects />

      <Section id="contact" title="Connect">
        <p className="text-zinc-600 dark:text-zinc-400">
          Feel free to{' '}
          <ObfuscatedEmailLink className={textLink} label="email me" /> or find
          a time on{' '}
          <a
            href="#"
            aria-disabled="true"
            title="Scheduling link coming soon"
            onClick={(event) => event.preventDefault()}
            className={`${textLink} cursor-not-allowed`}
          >
            Calendly
          </a>
          .
        </p>
      </Section>
    </motion.main>
  )
}
