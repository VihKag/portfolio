import { Play } from 'lucide-react'
import { useRef, useState } from 'react'
import type { ProjectDemo } from '../../data/projects'

/** Product demo: poster with a large play button, then the native video player. */
export function DemoVideo({ demo, title }: { demo: ProjectDemo; title: string }) {
  const video = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  const play = () => {
    setStarted(true)
    void video.current?.play()
  }

  return (
    <figure className="border border-line bg-ink-900/60">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <span className="label">{demo.label ?? 'Product demo'}</span>
        <span className="text-sm tabular-nums text-faint">{demo.duration}</span>
      </div>
      <div className={`relative bg-ink-950 ${demo.portrait ? 'aspect-[412/914]' : 'aspect-video'}`}>
        <video
          ref={video}
          className="size-full object-contain"
          src={demo.src}
          poster={demo.poster}
          preload="none"
          playsInline
          controls={started}
          onPlay={() => setStarted(true)}
          aria-label={`${title} — ${(demo.label ?? 'Product demo').toLowerCase()} video`}
        />
        {!started && (
          <button
            type="button"
            onClick={play}
            className="group absolute inset-0 grid place-items-center bg-black/15 transition-colors hover:bg-black/5"
          >
            <span className="inline-flex items-center gap-3 bg-signal px-5 py-3 text-sm font-medium text-ink-950 shadow-lg transition-transform group-hover:scale-105">
              <Play className="size-4 fill-current" aria-hidden />
              Watch demo · {demo.duration}
            </span>
          </button>
        )}
      </div>
      <figcaption className="border-t border-line px-4 py-3 text-sm leading-relaxed text-mute">{demo.caption}</figcaption>
    </figure>
  )
}
