import { ArrowSquareOut } from '@phosphor-icons/react'
import { PageHeader } from '../components/ui'
import { projects, inProgress, profile } from '../data/site'

export default function Projects() {
  return (
    <>
      <PageHeader title="Projects">Work you can open and try, plus what I’m building now.</PageHeader>
      <div className="space-y-6">
        {projects.map((p) => (
          <article key={p.title} className="card hover-card grid gap-6 xl:grid-cols-2">
            <img src={p.image} alt={p.alt} width="1280" height="720" loading="lazy" className="aspect-video w-full rounded-2xl border-2 border-line object-cover" />
            <div>
              <h2 className="text-3xl font-bold">{p.title}</h2>
              <p className="font-medium text-muted">{p.kind}</p>
              <p className="mt-3">{p.text}</p>
              {p.tech.length > 0 && <ul className="mt-3 flex flex-wrap gap-2" aria-label="Built with">{p.tech.map((t) => <li key={t} className="rounded-full bg-soft px-4 py-1 font-medium">{t}</li>)}</ul>}
              <a className="btn mt-5" href={p.url} target="_blank" rel="noopener noreferrer">{p.action} <ArrowSquareOut size={19} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span></a>
            </div>
          </article>
        ))}
      </div>
      <h2 className="mt-12 text-3xl font-bold">In progress</h2>
      <div className="mt-4 grid gap-6 md:grid-cols-2">{inProgress.map((p) => <article key={p.title} className="card hover-card"><h3 className="text-2xl font-semibold">{p.title}</h3><p className="mt-2">{p.text}</p></article>)}</div>
      <a className="link mt-8" href={profile.github} target="_blank" rel="noopener noreferrer">More code on my GitHub <ArrowSquareOut size={18} aria-hidden="true" /></a>
    </>
  )
}
