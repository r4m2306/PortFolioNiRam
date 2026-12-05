import { Link } from 'react-router-dom'
import { PageHeader, serviceIcons } from '../components/ui'
import { services } from '../data/site'

export default function Services() {
  return (
    <>
      <PageHeader title="Services">What I can build for you or your team.</PageHeader>
      <div className="grid gap-6 md:grid-cols-2">
        {services.map((s) => { const Icon = serviceIcons[s.icon]; return (
          <article key={s.title} className="card hover-card"><span className="badge"><Icon size={26} weight="bold" aria-hidden="true" /></span><h2 className="mt-5 text-2xl font-bold">{s.title}</h2><p className="mt-2">{s.text}</p></article>
        ) })}
      </div>
      <Link to="/contact" className="btn mt-8">Tell me about your project</Link>
    </>
  )
}
