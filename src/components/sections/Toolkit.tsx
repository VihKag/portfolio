import { projects } from '../../data/projects'
import { skillGroups, type Skill } from '../../data/skills'
import { CvSection } from '../ui/CvSection'
import { Reveal } from '../ui/Reveal'

const projectName = Object.fromEntries(projects.map((p) => [p.slug, p.name]))

function SkillItem({ skill, onOpen }: { skill: Skill; onOpen: (slug: string) => void }) {
  const used = (skill.usedIn ?? []).filter((s) => projectName[s])
  if (used.length === 0) return <span>{skill.name}</span>
  const where = used.map((s) => projectName[s]).join(', ')
  return (
    <button
      type="button"
      onClick={() => onOpen(used[0])}
      title={`Used in ${where} — open case study`}
      className="underline decoration-line-strong decoration-dotted underline-offset-4 transition-colors hover:text-mute hover:decoration-paper print:no-underline"
    >
      {skill.name}
    </button>
  )
}

/** Skills as a résumé list. Underlined skills open the case study where they were used. */
export function Toolkit({ onOpen }: { onOpen: (slug: string) => void }) {
  return (
    <CvSection id="toolkit" title="Skills" note={<p>Underlined skills link to the project where I used them.</p>}>
      <dl className="divide-y divide-line border-y border-line print:border-0">
        {skillGroups.map((g, i) => (
          <Reveal key={g.id} delay={i * 0.04} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6 print:py-1.5">
            <dt className="font-semibold">{g.label}</dt>
            <dd className="leading-relaxed">
              {g.items.map((s, j) => (
                <span key={s.name}>
                  <SkillItem skill={s} onOpen={onOpen} />
                  {j < g.items.length - 1 && <span className="mr-3 text-faint">,</span>}
                </span>
              ))}
            </dd>
          </Reveal>
        ))}
      </dl>
    </CvSection>
  )
}
