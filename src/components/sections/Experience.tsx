import { experience } from '../../data/experience'
import { CvSection } from '../ui/CvSection'
import { Reveal } from '../ui/Reveal'

export function Experience() {
  return (
    <CvSection id="experience" title="Experience">
      <ol className="space-y-10">
        {experience.map((r) => (
          <Reveal as="li" key={r.title + r.org}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 className="text-2xl font-semibold tracking-tight print:text-[13pt]">
                {r.title} <span className="font-normal text-mute">— {r.org}</span>
              </h3>
              <p className="text-[0.9375rem] font-semibold tabular-nums">{r.period}</p>
            </div>
            <p className="mt-1 text-[0.9375rem] text-mute">
              {r.context} · {r.location}
            </p>
            <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 leading-relaxed marker:text-faint print:space-y-1">
              {r.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-mute">
              <span className="font-semibold text-paper">Tech: </span>
              {r.stack.join(' · ')}
            </p>
          </Reveal>
        ))}
      </ol>
    </CvSection>
  )
}
