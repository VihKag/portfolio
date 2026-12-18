import { ArrowUpRight, Download, FileText, Mail, MapPin, Printer } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { experience } from '../../data/experience'
import { availabilityLabel, education, profile } from '../../data/profile'
import { GithubIcon, LinkedinIcon } from '../ui/BrandIcons'

const ease = [0.16, 1, 0.3, 1] as const

/** Résumé header: name, role, contact line and a snapshot of the essentials. */
export function Hero() {
  const reduce = useReducedMotion()
  const fade = (delay: number) =>
    reduce
      ? {}
      : { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease } }

  const current = experience[0]
  const contacts = [
    { icon: <MapPin className="size-4" />, label: profile.location },
    { icon: <Mail className="size-4" />, label: profile.email, href: `mailto:${profile.email}` },
    { icon: <GithubIcon className="size-4" />, label: `github.com/${profile.handle}`, href: profile.github },
    profile.linkedin && {
      icon: <LinkedinIcon className="size-4" />,
      label: profile.linkedin.replace(/^https:\/\/(www\.)?/, ''),
      href: profile.linkedin,
    },
  ].filter(Boolean) as { icon: React.ReactNode; label: string; href?: string }[]

  const facts = [
    { label: 'Current role', value: current ? `${current.title}, ${current.org}` : profile.title },
    { label: 'Since', value: current ? current.period.split('—')[0].trim() : '—' },
    { label: 'Focus', value: 'BPM · ERP · SQL Server · AI tools' },
    { label: 'Education', value: `${education.degree}, HCMUTE` },
  ]

  return (
    <section id="top" aria-labelledby="hero-title" className="shell pt-28 pb-6 lg:pt-36 print:pt-0 print:pb-2">
      <motion.p {...fade(0.05)} className="flex items-center gap-2 text-sm font-medium text-mute print:hidden">
        <span
          className={`size-2 rounded-full ${profile.availability === 'closed' ? 'bg-faint' : 'animate-pulse-dot bg-signal'}`}
          aria-hidden
        />
        {availabilityLabel[profile.availability]}
      </motion.p>

      <motion.h1
        {...fade(0.1)}
        id="hero-title"
        className="mt-4 text-[clamp(2.6rem,6.5vw,5rem)] font-bold leading-[1.02] tracking-[-0.035em] print:mt-0 print:text-[30pt]"
      >
        {profile.name}
      </motion.h1>
      <motion.p {...fade(0.18)} className="mt-3 text-xl font-medium text-mute sm:text-2xl print:text-[13pt]">
        {profile.title} — internal business systems in manufacturing
      </motion.p>

      <motion.ul {...fade(0.26)} className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] print:mt-2 print:text-[10pt]">
        {contacts.map((c) => (
          <li key={c.label} className="flex items-center gap-2">
            <span className="text-faint print:hidden" aria-hidden>
              {c.icon}
            </span>
            {c.href ? (
              <a
                href={c.href}
                {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="underline-offset-4 hover:text-mute hover:underline"
              >
                {c.label}
              </a>
            ) : (
              <span>{c.label}</span>
            )}
          </li>
        ))}
      </motion.ul>

      <motion.div {...fade(0.34)} className="mt-8 flex flex-wrap gap-3 print:hidden">
        <a
          href={`mailto:${profile.email}`}
          className="group inline-flex h-11 items-center gap-2.5 bg-signal px-5 text-sm font-medium text-ink-950 transition-colors hover:bg-mute"
        >
          <Mail className="size-4" /> Email me
        </a>
        {profile.resumeUrl ? (
          <a
            href={profile.resumeUrl}
            download
            className="inline-flex h-11 items-center gap-2.5 border border-line-strong px-5 text-sm font-medium transition-colors hover:border-paper"
          >
            <Download className="size-4" /> Download CV
          </a>
        ) : (
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-11 items-center gap-2.5 border border-line-strong px-5 text-sm font-medium transition-colors hover:border-paper"
          >
            <Printer className="size-4" /> Save as PDF
          </button>
        )}
        <a
          href="#work"
          className="inline-flex h-11 items-center gap-2 px-2 text-sm font-medium text-mute underline-offset-4 hover:text-paper hover:underline"
        >
          <FileText className="size-4" /> Case studies <ArrowUpRight className="size-3.5" />
        </a>
      </motion.div>

      <motion.dl
        {...fade(0.42)}
        className="mt-12 grid grid-cols-2 gap-px border border-line bg-line lg:grid-cols-4 print:hidden"
      >
        {facts.map((f) => (
          <div key={f.label} className="bg-ink-950 p-4">
            <dt className="label">{f.label}</dt>
            <dd className="mt-1 text-[0.9375rem] font-medium leading-snug">{f.value}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  )
}
