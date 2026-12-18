import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../data/projects'
import { Reveal } from '../ui/Reveal'
import { StatusTag } from '../ui/StatusTag'
import { ArchitectureDiagram } from './ArchitectureDiagram'
import { DemoVideo } from './DemoVideo'

interface Props {
  project: Project
  onOpen: (slug: string) => void
}

/** One project entry, written like a résumé line item, with its demo (or diagram) beside it. */
export function CaseFileRow({ project, onOpen }: Props) {
  const highlights = project.decisions.slice(0, 2)
  return (
    <article
      aria-labelledby={`${project.slug}-title`}
      className="grid gap-8 border-b border-line pb-12 last:border-b-0 last:pb-0 xl:grid-cols-9 print:block print:pb-4"
    >
      <Reveal className="xl:col-span-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 id={`${project.slug}-title`} className="text-2xl font-semibold tracking-tight print:text-[13pt]">
            {project.name}
          </h3>
          <p className="text-[0.9375rem] font-semibold tabular-nums">{project.period}</p>
        </div>
        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className="text-[0.9375rem] text-mute">{project.kind}</p>
          <StatusTag status={project.status.tone} label={project.status.label} />
        </div>

        <p className="mt-4 leading-relaxed">{project.summary}</p>

        <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[0.9375rem] leading-relaxed text-mute marker:text-faint">
          {highlights.map((d) => (
            <li key={d.title}>
              <span className="font-medium text-paper">{d.title}.</span> {d.why}
            </li>
          ))}
        </ul>

        <p className="mt-4 text-sm text-mute">
          <span className="font-semibold text-paper">Tech: </span>
          {project.stack.join(' · ')}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 print:hidden">
          <button
            type="button"
            onClick={() => onOpen(project.slug)}
            className="group/btn inline-flex h-10 items-center gap-2 bg-paper px-4 text-sm font-medium text-ink-950 transition-colors hover:bg-mute"
          >
            Full case study
            <ArrowUpRight className="size-4 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
          </button>
          {project.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:text-mute hover:underline"
            >
              {l.label} <ArrowUpRight className="size-3" />
            </a>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.08} className="xl:col-span-4 print:hidden">
        {project.demo ? (
          <DemoVideo demo={project.demo} title={project.name} />
        ) : (
          <ArchitectureDiagram architecture={project.architecture} />
        )}
      </Reveal>
    </article>
  )
}
