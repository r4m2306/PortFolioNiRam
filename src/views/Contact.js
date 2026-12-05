import { useState } from 'react'
import { EnvelopeSimple, PaperPlaneTilt, DownloadSimple, DiscordLogo } from '@phosphor-icons/react'
import { PageHeader } from '../components/ui'
import { profile } from '../data/site'

export default function Contact() {
  const [status, setStatus] = useState('idle')
  const send = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
      if (!res.ok) throw new Error()
      form.reset(); setStatus('sent')
    } catch { setStatus('error') }
  }
  return (
    <>
      <PageHeader title="Contact">Send a message about an internship, OJT or a project.</PageHeader>
      <div className="grid gap-6 xl:grid-cols-[1fr_24rem]">
        <form onSubmit={send} className="card space-y-5">
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <label className="block font-semibold">Your name<input name="name" required autoComplete="name" className="field font-normal" /></label>
          <label className="block font-semibold">Your email<input name="email" type="email" required autoComplete="email" className="field font-normal" /></label>
          <label className="block font-semibold">Message<textarea name="message" required rows={6} className="field font-normal" /></label>
          <button className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Sending message' : 'Send message'} <PaperPlaneTilt size={19} aria-hidden="true" /></button>
          <p role="status" className="min-h-8 font-semibold">
            {status === 'sent' && 'Message sent. Thank you!'}
            {status === 'error' && 'Message not sent. Check your connection and try again, or reach me on Facebook.'}
          </p>
        </form>
        <div className="card flex flex-col items-start gap-4 self-start">
          <h2 className="text-2xl font-bold">Other ways to reach me</h2>
          {profile.email && <a className="link break-all" href={`mailto:${profile.email}`}><EnvelopeSimple size={22} className="shrink-0" aria-hidden="true" />{profile.email}</a>}
          <a className="link" href={profile.facebook} target="_blank" rel="noopener noreferrer">Message me on Facebook</a>
          <p className="flex items-center gap-2"><DiscordLogo size={22} aria-hidden="true" />Discord: <strong>{profile.discord}</strong></p>
          <a className="link" href={profile.resume} download><DownloadSimple size={22} aria-hidden="true" />Download my resume</a>
        </div>
      </div>
    </>
  )
}
