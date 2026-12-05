import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FolderOpen, ArrowUpRight } from '@phosphor-icons/react'
import MacbookFrame from './MacbookFrame'
import { projects } from '../data/site'

const GAP = 16
const SPEED = 40

function Stack({ hidden }) {
  return (
    <ul className="flex flex-col" style={{ gap: GAP }} aria-hidden={hidden || undefined}>
      {projects.map((p) => <li key={p.title}><MacbookFrame src={p.image} alt={hidden ? '' : `${p.title}: ${p.alt}`} /></li>)}
    </ul>
  )
}

export default function ProjectsCard({ className = '' }) {
  const track = useRef(null)
  const list = useRef(null)
  useEffect(() => {
    const el = list.current
    const strip = track.current
    if (!el || !strip || typeof ResizeObserver === 'undefined') return
    const ro = new ResizeObserver(() => {
      const distance = el.offsetHeight + GAP
      strip.style.setProperty('--loop', `${distance}px`)
      strip.style.setProperty('--loop-time', `${distance / SPEED}s`)
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <section data-cursor-grow className={`tile projects-card relative grid min-w-0 gap-4 sm:grid-cols-[1fr_48%] ${className}`}>
      <div className="flex min-w-0 flex-col">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-ink text-bg"><FolderOpen size={17} weight="bold" aria-hidden="true" /></span>
          <h2 className="projects-title text-base font-bold uppercase tracking-wider">
            <Link to="/projects" aria-label="Projects: see all projects" className="after:absolute after:inset-0 after:z-10 after:rounded-3xl focus-visible:outline-none">Projects</Link>
          </h2>
          <ArrowUpRight size={18} weight="bold" className="projects-arrow ml-auto sm:ml-1" aria-hidden="true" />
        </div>
        <p className="mt-1 text-sm text-muted">Web apps and game add-on work you can try.</p>
      </div>

      <div className="projects-window">
        <div ref={track} className="projects-track mx-auto flex flex-col" style={{ gap: GAP }}>
          <div ref={list}><Stack /></div>
          <Stack hidden />
        </div>
      </div>
    </section>
  )
}
