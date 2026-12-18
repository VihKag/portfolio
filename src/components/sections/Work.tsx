import { projects } from '../../data/projects'
import { CaseFileRow } from '../projects/CaseFileRow'
import { CvSection } from '../ui/CvSection'

export function Work({ onOpen }: { onOpen: (slug: string) => void }) {
  return (
    <CvSection
      id="work"
      title="Projects"
      note={
        <p>
          Each project has a full case study: problem, architecture, decisions and trade-offs. Systems built for my
          employer are confidential and not shown.
        </p>
      }
    >
      <div className="space-y-12">
        {projects.map((p) => (
          <CaseFileRow key={p.slug} project={p} onOpen={onOpen} />
        ))}
      </div>
    </CvSection>
  )
}
