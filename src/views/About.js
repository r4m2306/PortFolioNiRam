import { DownloadSimple } from '@phosphor-icons/react'
import { PageHeader } from '../components/ui'
import { profile } from '../data/site'

export default function About() {
  return (
    <>
      <PageHeader title="About me">A game developer who also builds web and mobile apps.</PageHeader>
      <div className="card space-y-5">
        <p className="max-w-[65ch]">I’m {profile.fullName}. I turn ideas into playable experiences, and I bring the same problem-solving to web apps, from the front end to the database.</p>
        <p className="max-w-[65ch]">I write game logic in TypeScript and JavaScript and use JSON to keep systems clean, data-driven and easy to expand.</p>
        <p>Every project goes through the same loop: sketch it, build it, test it, polish it.</p>
        <h2 className="text-2xl font-bold">Education</h2>
        <p>{profile.degree}<br />{profile.school}, {profile.location}</p>
        <a className="btn" href={profile.resume} download>Download my resume <DownloadSimple size={19} aria-hidden="true" /></a>
      </div>
    </>
  )
}
