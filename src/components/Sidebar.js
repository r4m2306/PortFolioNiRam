import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { FacebookLogo, LinkedinLogo, DiscordLogo, GithubLogo, Moon, Sun, House, FolderOpen, Stack, User, ChatCircle, List, X, Check } from '@phosphor-icons/react'
import { profile, pages } from '../data/site'
import { VerifiedBadge } from './ui'
import VisitCount from './VisitCount'
import { toggleTheme } from '../lib/theme'

const icons = { '/': House, '/projects': FolderOpen, '/services': Stack, '/about': User, '/contact': ChatCircle }
const round = 'grid size-11 place-items-center rounded-full border-2 border-line bg-surface hover:bg-soft cursor-pointer'

export default function Sidebar() {
  const [theme, setTheme] = useState('light')
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState('')
  const { pathname } = useLocation()

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || 'light')
  }, [])
  useEffect(() => setOpen(false), [pathname])

  const copyDiscord = async () => {
    try { await navigator.clipboard.writeText(profile.discord); setMessage(`Copied Discord: ${profile.discord}`) } catch { setMessage(`Discord: ${profile.discord}`) }
  }
  const dark = theme === 'dark'

  return (
    <header className="border-b-2 border-line bg-bg px-5 py-5 lg:fixed lg:px-7 lg:py-9 lg:inset-y-0 lg:left-0 lg:flex lg:w-80 lg:flex-col lg:overflow-y-auto lg:border-b-0 lg:border-r-2">
      <div className="flex items-center gap-4 lg:flex-col lg:gap-4 lg:text-center">
        <img src="/images/avatar.webp" alt="Portrait of Rhammzthienne Tindoy" width="480" height="640" className="size-16 shrink-0 rounded-full border-2 border-line bg-white object-cover object-[50%_40%] lg:size-32" />
        <div className="min-w-0 wrap-anywhere">
          <Link to="/" className="block text-lg font-bold leading-tight">
            {profile.name.split(' ').slice(0, -1).join(' ')}{' '}
            <span className="whitespace-nowrap">{profile.name.split(' ').at(-1)}<VerifiedBadge className="ml-1" /></span>
          </Link>
          <p className="mt-1 text-sm text-muted">{profile.handle}<VisitCount /></p>
        </div>
      </div>

      <ul className="mt-5 flex flex-wrap justify-center gap-2" aria-label="Social links and theme">
        <li><a className={round} href={profile.facebook} target="_blank" rel="me noopener noreferrer" aria-label="Facebook (opens in a new tab)"><FacebookLogo size={20} weight="fill" /></a></li>
        <li>
          {profile.linkedin
            ? <a className={round} href={profile.linkedin} target="_blank" rel="me noopener noreferrer" aria-label="LinkedIn (opens in a new tab)"><LinkedinLogo size={20} weight="fill" /></a>
            : <button type="button" className={`${round} border-dashed`} onClick={() => setMessage('LinkedIn link coming soon')} aria-label="LinkedIn, link coming soon"><LinkedinLogo size={20} weight="fill" /></button>}
        </li>
        <li><a className={round} href={profile.github} target="_blank" rel="me noopener noreferrer" aria-label="GitHub (opens in a new tab)"><GithubLogo size={20} weight="fill" /></a></li>
        <li><button type="button" className={round} onClick={copyDiscord} aria-label={`Copy Discord username ${profile.discord}`} title="Copy Discord username">{message.startsWith('Copied') ? <Check size={20} /> : <DiscordLogo size={20} weight="fill" />}</button></li>
        <li><button type="button" className={round} onClick={(e) => toggleTheme(e.currentTarget, dark ? 'light' : 'dark', setTheme)} aria-pressed={dark} aria-label="Dark mode">{dark ? <Sun size={20} weight="fill" /> : <Moon size={20} weight="fill" />}</button></li>
      </ul>
      <p role="status" className="mt-2 text-center text-sm font-medium empty:hidden">{message}</p>

      <button type="button" className="btn btn-alt mt-2 w-full lg:!hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu">
        {open ? <X size={21} /> : <List size={21} />} {open ? 'Close menu' : 'Menu'}
      </button>

      <div id="menu" className={`${open ? 'flex' : 'hidden'} flex-1 flex-col lg:flex`}>
        <nav aria-label="Main" className="mt-7 border-t-2 border-soft pt-7">
          <ul className="space-y-1.5">
            {Object.entries(pages).map(([to, page]) => {
              const Icon = icons[to]
              return (
                <li key={to}>
                  <NavLink to={to} end className={({ isActive }) => `flex min-h-14 items-center gap-4 rounded-2xl border-2 px-4 font-medium ${isActive ? 'border-line bg-surface font-semibold shadow-sm' : 'border-transparent text-muted hover:bg-surface hover:text-ink'}`}>
                    <Icon size={22} aria-hidden="true" /> {page.label}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </nav>
        <p className="mt-7 border-t-2 border-soft pt-5 text-xs leading-relaxed text-muted lg:mt-auto">© 2026<br />{profile.name}. All rights reserved.</p>
      </div>
    </header>
  )
}
