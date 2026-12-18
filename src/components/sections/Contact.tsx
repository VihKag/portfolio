import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { useState } from 'react'
import { profile } from '../../data/profile'
import { CvSection } from '../ui/CvSection'
import { Reveal } from '../ui/Reveal'

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const rows = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'GitHub', value: profile.github.replace('https://', ''), href: profile.github },
    profile.linkedin && {
      label: 'LinkedIn',
      value: profile.linkedin.replace(/^https:\/\/(www\.)?/, ''),
      href: profile.linkedin,
    },
    { label: 'Location', value: `${profile.location} (${profile.timezoneLabel})` },
  ].filter(Boolean) as { label: string; value: string; href?: string }[]

  return (
    <CvSection id="contact" title="Contact">
      <Reveal>
        <p className="max-w-2xl text-lg leading-relaxed">
          Open to software engineering roles and project collaborations. Email is the best way to reach me.
        </p>
        <dl className="mt-6 max-w-2xl divide-y divide-line border-y border-line">
          {rows.map((r) => (
            <div key={r.label} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3">
              <dt className="label self-center">{r.label}</dt>
              <dd className="break-all">
                {r.href ? (
                  <a
                    href={r.href}
                    {...(r.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="inline-flex items-center gap-1 underline-offset-4 hover:text-mute hover:underline"
                  >
                    {r.value}
                    {r.href.startsWith('http') && <ArrowUpRight className="size-3.5" aria-hidden />}
                  </a>
                ) : (
                  r.value
                )}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap gap-3 print:hidden">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-11 items-center gap-2.5 bg-signal px-5 text-sm font-medium text-ink-950 transition-colors hover:bg-mute"
          >
            <Mail className="size-4" /> Email me
          </a>
          <button
            type="button"
            onClick={copy}
            className="inline-flex h-11 items-center gap-2 border border-line-strong px-5 text-sm font-medium transition-colors hover:border-paper"
            aria-live="polite"
          >
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            {copied ? 'Copied' : 'Copy email'}
          </button>
        </div>
      </Reveal>
    </CvSection>
  )
}
