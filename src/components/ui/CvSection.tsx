import type { ReactNode } from 'react'

interface CvSectionProps {
  id: string
  title: string
  note?: ReactNode
  children: ReactNode
}

/** One résumé section: a small heading in the left column, content on the right. */
export function CvSection({ id, title, note, children }: CvSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="shell scroll-mt-20 py-10 lg:py-14 print:py-3">
      <div className="grid gap-6 border-t-2 border-paper pt-5 lg:grid-cols-12 lg:gap-10 print:grid-cols-12 print:gap-6 print:pt-3">
        <div className="lg:col-span-3 print:col-span-3">
          <div className="lg:sticky lg:top-24">
            <h2 id={`${id}-title`} className="text-sm font-bold uppercase tracking-[0.08em]">
              {title}
            </h2>
            {note && <div className="mt-2 text-sm leading-relaxed text-mute print:hidden">{note}</div>}
          </div>
        </div>
        <div className="min-w-0 lg:col-span-9 print:col-span-9">{children}</div>
      </div>
    </section>
  )
}
