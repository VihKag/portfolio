import type { FeatureStatus } from '../../data/projects'
import { statusLabel } from '../../data/projects'

const tone: Record<FeatureStatus, string> = {
  shipped: 'border-signal/40 text-signal',
  'in-progress': 'border-paper/30 text-paper',
  planned: 'border-violet/40 text-violet',
  paused: 'border-violet/40 text-violet',
}

const dot: Record<FeatureStatus, string> = {
  shipped: 'bg-signal',
  'in-progress': 'bg-paper animate-blink',
  planned: 'bg-violet',
  paused: 'border border-violet bg-transparent',
}

export function StatusTag({ status, label }: { status: FeatureStatus; label?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 border px-2 py-0.5 text-xs font-medium ${tone[status]}`}
    >
      <span className={`size-1.5 rounded-full ${dot[status]}`} aria-hidden />
      {label ?? statusLabel[status]}
    </span>
  )
}
