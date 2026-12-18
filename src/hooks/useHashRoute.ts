import { useCallback, useEffect, useState } from 'react'

/**
 * Minimal hash router for case-study pages: `#/work/<slug>`.
 * Hash routing keeps deep links working on any static host (GitHub Pages included)
 * without a router dependency or server rewrites.
 */
const PREFIX = '#/work/'

function read() {
  const h = window.location.hash
  return h.startsWith(PREFIX) ? decodeURIComponent(h.slice(PREFIX.length)) : null
}

export function useCaseStudyRoute() {
  const [slug, setSlug] = useState<string | null>(read)

  useEffect(() => {
    const onHash = () => setSlug(read())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const open = useCallback((s: string) => {
    window.location.hash = PREFIX + s
  }, [])

  const close = useCallback((returnTo = '#work') => {
    // Replace the case-study hash so Back doesn't reopen it.
    history.replaceState(null, '', returnTo)
    setSlug(null)
    document.getElementById(returnTo.slice(1))?.scrollIntoView({ block: 'start' })
  }, [])

  return { slug, open, close }
}
