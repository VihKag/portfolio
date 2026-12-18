import { ArrowUpRight } from 'lucide-react'
import { experiments, interests } from '../../data/lab'
import { profile } from '../../data/profile'
import { CvSection } from '../ui/CvSection'
import { Reveal } from '../ui/Reveal'

export function Lab() {
  return (
    <CvSection id="lab" title="Other projects" note={<p>Side projects and earlier work across AI, web, mobile and computer vision.</p>}>
      <ul className="divide-y divide-line border-y border-line print:border-0">
        {experiments.map((e, i) => (
          <Reveal as="li" key={e.id} delay={i * 0.04}>
            <a
              href={e.href}
              target="_blank"
              rel="noreferrer"
              className="group grid gap-1 py-4 transition-colors hover:bg-ink-900 sm:grid-cols-[1fr_auto] sm:gap-x-6 sm:px-2 print:py-1.5"
            >
              <span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  {e.name}
                  <ArrowUpRight aria-hidden className="size-3.5 text-faint transition-colors group-hover:text-paper print:hidden" />
                </span>
                <span className="mt-1 block text-mute">{e.note}</span>
                <span className="mt-1 block text-sm text-faint">{e.stack.join(' · ')}</span>
              </span>
              <span className="text-[0.9375rem] font-semibold tabular-nums sm:text-right">{e.year}</span>
              <span className="sr-only"> — open repository on GitHub</span>
            </a>
          </Reveal>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <p className="text-sm text-mute">
          <span className="font-semibold text-paper">Interests: </span>
          {interests.join(' · ')}
        </p>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:text-mute hover:underline"
        >
          All repositories on GitHub <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </CvSection>
  )
}
