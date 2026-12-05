import { useEffect, useRef, useState } from 'react'
import { Notebook, Sparkle, Code, FileHtml, Wind, FileJs, FileTs, Atom, Triangle, Coffee, Database, GithubLogo, AndroidLogo, Fire } from '@phosphor-icons/react'
import { tools } from '../data/site'

const fallback = { notion: Notebook, claude: Sparkle, vscode: Code, html: FileHtml, tailwind: Wind, javascript: FileJs, typescript: FileTs, react: Atom, nextjs: Triangle, java: Coffee, mysql: Database, github: GithubLogo, androidstudio: AndroidLogo, firebase: Fire }

function Logo({ tool }) {
  const [missing, setMissing] = useState(false)
  const img = useRef(null)
  useEffect(() => { const el = img.current; if (el && el.complete && el.naturalWidth === 0) setMissing(true) }, [])
  const props = { className: 'tool-logo shrink-0', style: { '--brand': tool.color }, 'data-mono': tool.mono || undefined, 'data-dim': tool.dim || undefined, 'aria-hidden': true }
  if (missing) { const Icon = fallback[tool.slug] || Code; return <Icon size={24} weight="fill" {...props} /> }
  return <img ref={img} src={tool.logo || `/images/tools/${tool.slug}.png`} alt="" width="24" height="24" onError={() => setMissing(true)} {...props} className={`${props.className} size-6 object-contain`} />
}

function Row({ hidden }) {
  return (
    <ul className="flex gap-4 pr-4" aria-hidden={hidden || undefined}>
      {tools.map((tool) => (
        <li key={tool.name} className="flex shrink-0 items-center gap-3 whitespace-nowrap rounded-full border-2 border-line bg-bg px-6 py-3 font-semibold"><Logo tool={tool} />{tool.name}</li>
      ))}
    </ul>
  )
}

export default function Marquee() {
  return (
    <section className="card flex flex-col gap-3 !px-5 !py-3 md:flex-row md:items-center" aria-labelledby="tools">
      <div className="shrink-0 md:border-r-2 md:border-soft md:pr-5 md:pl-2">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted">Daily drivers</p>
        <h2 id="tools" className="text-xl font-bold">Tools I work with</h2>
      </div>
      <div className="marquee min-w-0 flex-1 overflow-hidden py-1">
        <div className="marquee-track"><Row /><Row hidden /></div>
      </div>
    </section>
  )
}
