import { certifications, education } from '../../data/profile'
import { CvSection } from '../ui/CvSection'
import { Reveal } from '../ui/Reveal'

export function Education() {
  return (
    <CvSection id="education" title="Education">
      <Reveal>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="text-xl font-semibold tracking-tight">{education.degree}</h3>
          <p className="text-[0.9375rem] font-semibold tabular-nums">{education.period}</p>
        </div>
        <p className="mt-1 text-mute">{education.school}</p>
      </Reveal>
      {certifications.length > 0 && (
        <Reveal delay={0.05} className="mt-8">
          <h3 className="label">Certifications</h3>
          <ul className="mt-3 space-y-1.5">
            {certifications.map((c) => (
              <li key={c.name}>
                {c.name} <span className="text-mute">— {c.issuer}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </CvSection>
  )
}
