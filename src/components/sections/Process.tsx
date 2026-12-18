import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'
import { processSteps } from '../../data/process'
import { Reveal } from '../ui/Reveal'
import { SectionHeader } from '../ui/SectionHeader'

export function Process() {
  const ref = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  return (
    <section id="process" aria-labelledby="process-title" className="relative border-y border-line bg-ink-900/40 py-24 lg:py-36">
      <div className="shell">
        <SectionHeader
          id="process-title"
          kicker="How I work"
          title={
            <>
              How I turn ideas
              <br />
              <span className="text-mute">into software</span>
            </>
          }
        />

        <ol ref={ref} className="relative mt-16 grid gap-0 md:grid-cols-2 xl:grid-cols-6">
          {/* Signal line (desktop horizontal, mobile vertical) */}
          <div aria-hidden className="absolute left-0 right-0 top-0 hidden h-px bg-line-strong xl:block">
            <motion.div
              className="h-full origin-left bg-signal"
              style={{ scaleX: reduce ? 1 : progress }}
            />
          </div>
          <div aria-hidden className="absolute bottom-0 left-[7px] top-0 w-px bg-line-strong md:hidden">
            <motion.div className="h-full w-full origin-top bg-signal" style={{ scaleY: reduce ? 1 : progress }} />
          </div>

          {processSteps.map((s, i) => (
            <Reveal
              as="li"
              key={s.id}
              delay={i * 0.06}
              className="relative pb-10 pl-10 md:border-l md:border-line md:px-6 md:pb-12 md:pt-10 xl:first:border-l-0 xl:first:pl-0"
            >
              <span
                aria-hidden
                className="absolute left-0 top-1.5 size-[15px] border border-signal bg-ink-950 md:hidden"
              />
              <span aria-hidden className="absolute -top-[3px] left-6 hidden size-[7px] bg-signal xl:block" />
              <p className="font-mono text-xs text-signal">{s.id}</p>
              <h3 className="display mt-3 text-3xl">{s.name}</h3>
              <p className="mt-3 text-mute">{s.body}</p>
              <p className="label mt-6 text-faint">
                <span className="text-mute">Output:</span> {s.artifact}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
