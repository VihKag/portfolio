import { about } from '../../data/profile'
import { CvSection } from '../ui/CvSection'
import { Reveal } from '../ui/Reveal'

export function About() {
  return (
    <CvSection id="about" title="Summary">
      <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-mute print:text-[10.5pt]">
        {about.intro.map((p, i) => (
          <Reveal key={i} delay={i * 0.05}>
            <p className={i === 0 ? 'text-paper' : undefined}>{p}</p>
          </Reveal>
        ))}
      </div>
    </CvSection>
  )
}
