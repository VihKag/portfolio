import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

interface SectionHeaderProps {
  kicker: string
  title: ReactNode
  aside?: ReactNode
  id?: string
}

/** Section heading: short label + large display title. */
export function SectionHeader({ kicker, title, aside, id }: SectionHeaderProps) {
  return (
    <header className="grid gap-8 border-t border-line pt-6 lg:grid-cols-12">
      <div className="flex items-center gap-3 lg:col-span-3 lg:items-start">
        <span className="h-px w-6 bg-signal lg:mt-[0.55em]" aria-hidden />
        <span className="label text-paper">{kicker}</span>
      </div>
      <div className="lg:col-span-9">
        <Reveal>
          <h2 id={id} className="display text-[clamp(2.4rem,6.2vw,6rem)]">
            {title}
          </h2>
        </Reveal>
        {aside && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">{aside}</div>}
      </div>
    </header>
  )
}
