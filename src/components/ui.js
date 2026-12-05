import { Link } from 'react-router-dom'
import { ArrowUpRight, Stack, Globe, DeviceMobile, GameController } from '@phosphor-icons/react'

export const serviceIcons = { stack: Stack, web: Globe, app: DeviceMobile, game: GameController }

export function PageHeader({ title, children }) {
  return (
    <header className="mb-8">
      <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-[62ch] text-xl text-muted">{children}</p>
    </header>
  )
}

export function Tile({ icon: Icon, title, summary, to, label, className = '', children }) {
  return (
    <section data-cursor-grow className={`tile hover-card group relative flex min-w-0 flex-col ${className}`}>
      <div className="flex items-center gap-2.5">
        <span className="tile-badge grid size-8 shrink-0 place-items-center rounded-lg bg-ink text-bg"><Icon size={17} weight="bold" aria-hidden="true" /></span>
        <h2 className="tile-title text-base font-bold uppercase tracking-wider">
          <Link to={to} aria-label={label} className="after:absolute after:inset-0 after:z-10 after:rounded-3xl focus-visible:outline-none">{title}</Link>
        </h2>
        <ArrowUpRight size={18} weight="bold" className="tile-arrow ml-auto" aria-hidden="true" />
      </div>
      {summary && <p className="mt-1 text-sm text-muted">{summary}</p>}
      <div className="mt-3 flex flex-1 flex-col justify-center">{children}</div>
    </section>
  )
}

const star = 'M12 .5l2.41 2.52 3.34-.98.83 3.38 3.38.83-.98 3.34L23.5 12l-2.52 2.41.98 3.34-3.38.83-.83 3.38-3.34-.98L12 23.5l-2.41-2.52-3.34.98-.83-3.38-3.38-.83.98-3.34L.5 12l2.52-2.41-.98-3.34 3.38-.83.83-3.38 3.34.98z'

export function VerifiedBadge({ className = '' }) {
  return (
    <svg className={`verified ${className}`} viewBox="0 0 24 24" role="img" aria-label="Verified">
      <path className="verified-star" d={star} />
      <path className="verified-check" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" d="M7.6 12.3l3 3 5.8-6" />
    </svg>
  )
}
