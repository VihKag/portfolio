import { motion, useReducedMotion } from 'motion/react'
import type { Project } from '../../data/projects'

/**
 * Layered architecture diagram rendered from data.
 * Each layer is a lane; a connector with a moving pulse runs between lanes.
 */
export function ArchitectureDiagram({ architecture, compact = false }: Pick<Project, 'architecture'> & { compact?: boolean }) {
  const reduce = useReducedMotion()
  return (
    <figure className="border border-line bg-ink-900/60">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="label">System architecture</span>
      </div>
      <div className={`grid-lines relative ${compact ? 'p-4' : 'p-5 sm:p-8'}`} style={{ backgroundSize: '24px 24px' }}>
        {architecture.layers.map((layer, i) => (
          <div key={layer.label}>
            {i > 0 && (
              <div className="relative ml-6 h-8 w-px bg-line-strong" aria-hidden>
                {!reduce && (
                  <motion.span
                    className="absolute -left-[2px] size-[5px] bg-signal"
                    animate={{ top: ['0%', '100%'] }}
                    transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
                  />
                )}
              </div>
            )}
            <motion.div
              className="border border-line-strong bg-ink-950"
              initial={reduce ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="label border-b border-line px-3 py-2 text-signal">{layer.label}</p>
              <ul className="flex flex-wrap gap-px bg-line">
                {layer.nodes.map((n) => (
                  <li key={n.name} className="min-w-[8.5rem] flex-1 bg-ink-950 px-3 py-2.5">
                    <p className="font-mono text-[13px] text-paper">{n.name}</p>
                    {n.note && <p className="font-mono text-xs text-faint">{n.note}</p>}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        ))}
      </div>
      <figcaption className="border-t border-line px-4 py-3 text-sm text-mute">{architecture.caption}</figcaption>
    </figure>
  )
}
