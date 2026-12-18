import { AnimatePresence } from 'motion/react'
import { SiteNav } from './components/navigation/SiteNav'
import { Footer } from './components/layout/Footer'
import { CaseStudy } from './components/projects/CaseStudy'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Education } from './components/sections/Education'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Lab } from './components/sections/Lab'
import { Toolkit } from './components/sections/Toolkit'
import { Work } from './components/sections/Work'
import { projects } from './data/projects'
import { useCaseStudyRoute } from './hooks/useHashRoute'

export default function App() {
  const { slug, open, close } = useCaseStudyRoute()
  const project = projects.find((p) => p.slug === slug) ?? null

  return (
    <>
      <SiteNav />
      <div inert={project ? true : undefined}>
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Work onOpen={open} />
        <Toolkit onOpen={open} />
        <Lab />
        <Education />
        <Contact />
      </main>
      <Footer />
      </div>
      <AnimatePresence>
        {project && <CaseStudy key={project.slug} project={project} onClose={() => close()} onNavigate={open} />}
      </AnimatePresence>
    </>
  )
}
