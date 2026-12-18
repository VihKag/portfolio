import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, type KeyboardEvent as ReactKeyboardEvent, type ReactNode } from 'react'
import { profile } from '../../data/profile'
import type { Project } from '../../data/projects'
import { projects } from '../../data/projects'
import { StatusTag } from '../ui/StatusTag'
import { ArchitectureDiagram } from './ArchitectureDiagram'
import { DemoVideo } from './DemoVideo'

interface Props {
  project: Project
  onClose: () => void
  onNavigate: (slug: string) => void
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-line py-12 lg:grid-cols-12">
      <div className="flex items-center gap-3 lg:col-span-3 lg:items-start">
        <span className="h-px w-6 shrink-0 bg-signal lg:mt-[0.6em]" aria-hidden />
        <h3 className="label text-paper">{title}</h3>
      </div>
      <div className="lg:col-span-9">{children}</div>
    </section>
  )
}

/** Full-screen case study document. Opens over the page at #/work/<slug>. */
export function CaseStudy({ project, onClose, onNavigate }: Props) {
  const reduce = useReducedMotion()
  const scroller = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const i = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(i + 1) % projects.length]
  const prev = projects[(i - 1 + projects.length) % projects.length]

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    const prevTitle = document.title
    document.body.style.overflow = 'hidden'
    document.title = `${project.name} — Case study · ${profile.name}`
    closeBtn.current?.focus({ preventScroll: true })
    scroller.current?.scrollTo({ top: 0 })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      document.title = prevTitle
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  // Keep focus inside the dialog.
  const onKeyDownTrap = (e: ReactKeyboardEvent) => {
    if (e.key !== 'Tab' || !scroller.current) return
    const f = scroller.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    if (!f.length) return
    const first = f[0]
    const last = f[f.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cs-title"
      ref={scroller}
      onKeyDown={onKeyDownTrap}
      className="fixed inset-0 z-[70] overflow-y-auto overscroll-contain bg-ink-950"
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Sticky bar */}
      <div className="sticky top-0 z-10 border-b border-line bg-ink-950/85 backdrop-blur-md">
        <div className="shell flex h-16 items-center justify-between">
          <p className="label">
            <span className="text-signal">Case study</span> / {project.name}
          </p>
          <button
            ref={closeBtn}
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center gap-2 border border-line-strong px-4 text-sm font-medium transition-colors hover:border-paper hover:text-mute"
          >
            Close <X className="size-4" />
          </button>
        </div>
      </div>

      <article className="shell pb-24">
        {/* Title block */}
        <header className="grid gap-8 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-9">
            <div className="flex flex-wrap items-center gap-3">
              <span className="label">{project.kind}</span>
              <span className="label text-faint">· {project.period}</span>
              <StatusTag status={project.status.tone} label={project.status.label} />
            </div>
            <h2 id="cs-title" className="display mt-8 text-[clamp(2.75rem,8vw,8rem)]">
              {project.name}
            </h2>
            <p className="mt-8 max-w-3xl text-xl leading-relaxed text-mute lg:text-2xl">{project.summary}</p>
          </div>
          <dl className="space-y-5 self-end border-l border-line pl-6 lg:col-span-3">
            <div>
              <dt className="label text-faint">Stack</dt>
              <dd className="mt-2 text-sm leading-relaxed text-paper">{project.stack.join(' · ')}</dd>
            </div>
            {project.links.length > 0 && (
              <div>
                <dt className="label text-faint">Links</dt>
                <dd className="mt-2 flex flex-col gap-1">
                  {project.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm text-signal hover:underline"
                    >
                      {l.label} <ArrowUpRight className="size-3" />
                    </a>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </header>

        {project.demo && (
          <Block title="Demo">
            <div
              className={
                project.extraDemos?.length
                  ? 'grid max-w-5xl items-start gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]'
                  : 'max-w-4xl'
              }
            >
              <DemoVideo demo={project.demo} title={project.name} />
              {project.extraDemos?.map((d) => (
                <div key={d.src} className={d.portrait ? 'mx-auto w-full max-w-[17rem] lg:max-w-none' : undefined}>
                  <DemoVideo demo={d} title={project.name} />
                </div>
              ))}
            </div>
          </Block>
        )}

        <Block title="Problem">
          <p className="max-w-3xl text-xl leading-relaxed lg:text-2xl">{project.problem}</p>
        </Block>

        <Block title="Solution & implementation">
          <ol className="space-y-5">
            {project.solution.map((s, n) => (
              <li key={n} className="grid max-w-3xl grid-cols-[2.5rem_1fr] text-lg leading-relaxed text-mute">
                <span className="font-mono text-sm text-faint">{String(n + 1).padStart(2, '0')}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
        </Block>

        <Block title="Technical architecture">
          <div className="max-w-4xl">
            <ArchitectureDiagram architecture={project.architecture} />
          </div>
        </Block>

        <Block title="Features">
          <ul className="max-w-4xl divide-y divide-line border-y border-line">
            {project.features.map((f) => (
              <li key={f.name} className="flex items-center justify-between gap-4 py-3">
                <span>{f.name}</span>
                <StatusTag status={f.status} />
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Key engineering decisions">
          <dl className="grid gap-px bg-line md:grid-cols-2">
            {project.decisions.map((d, n) => (
              <div key={d.title} className="bg-ink-950 p-6 md:p-8 md:[&:last-child:nth-child(odd)]:col-span-2">
                <dt className="flex gap-3">
                  <span className="font-mono text-xs text-signal">D{n + 1}</span>
                  <span className="text-lg font-medium">{d.title}</span>
                </dt>
                <dd className="mt-3 leading-relaxed text-mute">{d.why}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block title="Challenges & lessons">
          <div className="max-w-3xl space-y-8">
            {project.challenges.map((c) => (
              <div key={c.title} className="border-l-2 border-line-strong pl-5">
                <h4 className="text-lg font-medium">{c.title}</h4>
                <p className="mt-2 leading-relaxed text-mute">{c.body}</p>
              </div>
            ))}
          </div>
        </Block>

        {/* Pager */}
        {projects.length > 1 && (
        <nav aria-label="Other case studies" className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onNavigate(prev.slug)}
            className="group flex flex-col items-start gap-3 bg-ink-950 p-6 text-left transition-colors hover:bg-ink-900"
          >
            <span className="label inline-flex items-center gap-2">
              <ArrowLeft className="size-3" /> Previous
            </span>
            <span className="display text-3xl transition-colors group-hover:text-mute">{prev.name}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate(next.slug)}
            className="group flex flex-col items-end gap-3 bg-ink-950 p-6 text-right transition-colors hover:bg-ink-900"
          >
            <span className="label inline-flex items-center gap-2">
              Next <ArrowRight className="size-3" />
            </span>
            <span className="display text-3xl transition-colors group-hover:text-mute">{next.name}</span>
          </button>
        </nav>
        )}
      </article>
    </motion.div>
  )
}
