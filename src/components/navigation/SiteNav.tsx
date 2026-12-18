import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { profile } from '../../data/profile'
import { useActiveSection } from '../../hooks/useActiveSection'
import { navItems } from './nav-items'

// 'top' is observed so no nav item stays highlighted when back on the hero.
const ids = ['top', ...navItems.map((n) => n.id), 'contact']

export function SiteNav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useActiveSection(ids)
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock scroll + close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] bg-signal px-4 py-2 font-mono text-xs text-ink-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 print:hidden transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open
            ? 'border-b border-line bg-ink-950/80 backdrop-blur-md'
            : 'border-b border-transparent'
        }`}
      >
        <nav aria-label="Primary" className="shell flex h-16 items-center justify-between">
          <a href="#top" className="group flex items-center gap-3" aria-label={`${profile.name} — back to top`}>
            <span className="grid size-8 place-items-center border border-line-strong font-mono text-xs tracking-tight transition-colors group-hover:border-paper group-hover:text-mute">
              VK
            </span>
            <span className="hidden text-sm font-medium sm:block">
              {profile.shortName}
              <span className="text-faint"> / {profile.title}</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                      isActive ? 'text-paper' : 'text-mute hover:text-paper'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-3 -bottom-px h-px bg-signal"
                        transition={{ duration: reduce ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="hidden h-9 items-center border border-line-strong px-4 text-sm font-medium transition-colors hover:border-paper hover:text-mute sm:inline-flex"
            >
              Contact
            </a>
            <button
              type="button"
              className="grid size-10 place-items-center border border-line-strong lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-2.5 w-4" aria-hidden>
                <span
                  className={`absolute left-0 h-px w-4 bg-paper transition-transform duration-300 ${
                    open ? 'top-1/2 rotate-45' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute left-0 h-px w-4 bg-paper transition-transform duration-300 ${
                    open ? 'top-1/2 -rotate-45' : 'bottom-0'
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink-950 pt-16 lg:hidden"
            initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={reduce ? { opacity: 0 } : { clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul className="shell flex flex-1 flex-col justify-center gap-1">
              {[...navItems, { id: 'contact', label: 'Contact' }].map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: reduce ? 0 : 0.08 + i * 0.04, duration: 0.5 }}
                  className="border-b border-line"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-4"
                  >
                    <span className="display text-4xl sm:text-5xl">{item.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <p className="shell label pb-8">{profile.location}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
