'use client'
import { useEffect, useRef } from 'react'
import { BrowserRouter, StaticRouter, Routes, Route, useLocation } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import CursorRing from './components/CursorRing'
import SiteBackground from './components/SiteBackground'
import PageTransition from './components/PageTransition'
import { pages, profile } from './data/site'
import Home from './views/Home'
import Projects from './views/Projects'
import Services from './views/Services'
import About from './views/About'
import Contact from './views/Contact'

function RouteEffects() {
  const { pathname } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    const path = pathname.replace(/(.)\/$/, '$1')
    const page = pages[path]
    if (!page) return
    document.title = page.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description)
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', profile.siteUrl + (path === '/' ? '' : path))
    if (first.current) { first.current = false; return }
    window.scrollTo(0, 0)
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname])
  return null
}

function Shell() {
  return (
    <>
      <a href="#main" className="btn sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50">Skip to content</a>
      <RouteEffects />
      <SiteBackground />
      <Sidebar />
      <CursorRing />
      <main id="main" tabIndex={-1} className="px-5 py-8 outline-none lg:ml-80 lg:px-10 lg:py-8">
        <div className="mx-auto max-w-[110rem]">
          <PageTransition>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          </PageTransition>
        </div>
      </main>
    </>
  )
}

export default function App({ path }) {
  if (typeof window === 'undefined') return <StaticRouter location={path}><Shell /></StaticRouter>
  return <BrowserRouter><Shell /></BrowserRouter>
}
