import { Link } from 'react-router-dom'
import { ChatCircle, User, Stack, GraduationCap, Wrench, EnvelopeSimple, Code, DeviceMobile, GameController, Database } from '@phosphor-icons/react'
import Marquee from '../components/Marquee'
import ProjectsCard from '../components/ProjectsCard'
import { Tile, serviceIcons } from '../components/ui'
import { profile, services, inProgress } from '../data/site'

export default function Home() {
  return (
    <div className="flex flex-col xl:min-h-[calc(100dvh-4rem)]">
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-start sm:justify-between">
        <h1 className="text-4xl font-bold sm:text-5xl">I imagine it, then I build it.</h1>
        <Link to="/contact" className="btn !min-h-11 shrink-0 self-end !px-5 !py-2 sm:self-auto">Get in touch <ChatCircle size={17} aria-hidden="true" /></Link>
      </div>
      <p className="mt-3 max-w-[80ch] text-lg text-muted">I’m {profile.name}, a full stack, web, app and game developer from {profile.location}.</p>

      <div className="mt-6"><Marquee /></div>

      <div className="panel mt-5 grid gap-4 md:grid-cols-2 xl:flex-1 xl:grid-cols-12 xl:grid-rows-2">
        <ProjectsCard className="md:col-span-2 xl:col-span-6" />

        <Tile icon={User} title="About" label="About: read about me" summary="Who I am and how I work." to="/about" className="xl:col-span-3">
          <div className="about-fx flex items-center gap-3 xl:flex-col xl:text-center">
            <img src="/images/avatar.webp" alt="" width="480" height="640" className="about-photo size-20 shrink-0 rounded-full 2xl:size-28 border-2 border-line bg-white object-cover object-[50%_40%]" />
            <p className="text-sm">I turn ideas into playable experiences: sketch it, build it, test it, polish it.</p>
          </div>
        </Tile>

        <Tile icon={Wrench} title="Building now" label="Building now: see projects" summary="What I’m working on right now." to="/projects" className="xl:col-span-3">
          <div className="chips-window">
            <div className="chips-track">
              {[0, 1, 2, 3].map((copy) => (
                <ul key={copy} className="flex shrink-0 gap-2 pr-2" aria-hidden={copy > 0 || undefined}>
                  {inProgress.map((p) => <li key={p.title} className="flex items-center gap-2 whitespace-nowrap rounded-full border-2 border-line bg-bg px-3 py-0.5 text-sm font-semibold"><span className="size-2 rounded-full bg-[#3DDC84]" aria-hidden="true" />{p.title}</li>)}
                </ul>
              ))}
            </div>
          </div>
          <p className="mt-2 text-sm text-muted">{inProgress[0].text}</p>
        </Tile>

        <Tile icon={GraduationCap} title="Education" label="Education: more about me" summary="BSIT student, open to OJT." to="/about" className="xl:col-span-3">
          <div className="orbit" aria-hidden="true">
            <span className="orbit-core"><GraduationCap size={24} weight="bold" /></span>
            <div className="orbit-ring">
              {[Code, DeviceMobile, GameController, Database].map((Icon, i) => <span key={i} className="orbit-item" style={{ '--a': `${i * 90}deg` }}><span><Icon size={15} weight="bold" /></span></span>)}
            </div>
          </div>
          <p className="text-center text-sm font-semibold leading-snug">{profile.degree}</p>
          <p className="text-center text-sm text-muted">{profile.school}</p>
        </Tile>

        <Tile icon={Stack} title="Services" label="Services: see what I build" summary="What I can build for you." to="/services" className="xl:col-span-3">
          <ol className="divide-y-2 divide-soft">
            {services.map((s, i) => { const Icon = serviceIcons[s.icon]; return (
              <li key={s.title} className="service-row flex items-center gap-2.5 py-1 text-sm font-medium" style={{ '--i': i }}>
                <span className="service-icon grid size-7 shrink-0 place-items-center rounded-lg bg-soft"><Icon size={16} aria-hidden="true" /></span><span className="flex-1 leading-tight">{s.title}</span>
                <span className="service-num text-xs text-muted" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              </li>
            ) })}
          </ol>
        </Tile>

        <Tile icon={EnvelopeSimple} title="Contact" label="Contact: send a message" summary="Internships, OJT or development work." to="/contact" className="md:col-span-2 xl:col-span-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <p className="text-sm">Looking for an OJT, internship or entry-level role. Tell me about your project or team and I’ll get back to you.</p>
            <div className="roll-window">
              <div className="roll-track">
                {[0, 1].map((copy) => (
                  <ul key={copy} className="space-y-2 pb-2 text-sm" aria-hidden={copy > 0 || undefined}>
                    {[['Discord', profile.discord], ['Location', profile.location], ['GitHub', profile.handle], ['Open to', 'OJT and internships']].map(([label, value]) => (
                      <li key={label} className="rounded-2xl border-2 border-line bg-bg px-3 py-1.5 leading-snug"><span className="font-semibold">{label}</span><br /><span className="text-muted">{value}</span></li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </Tile>
      </div>
    </div>
  )
}
