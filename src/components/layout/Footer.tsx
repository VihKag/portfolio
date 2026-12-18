import { ArrowUp } from 'lucide-react'
import { profile } from '../../data/profile'

export function Footer() {
  return (
    <footer className="mt-10 border-t border-line print:hidden">
      <div className="shell flex flex-wrap items-center justify-between gap-4 py-8 text-sm font-medium text-faint">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>Built with React · TypeScript · Tailwind</p>
        <a href="#top" className="inline-flex items-center gap-2 text-mute transition-colors hover:text-paper">
          Back to top <ArrowUp className="size-3" />
        </a>
      </div>
    </footer>
  )
}
