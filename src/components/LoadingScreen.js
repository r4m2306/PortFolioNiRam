'use client'
import { useEffect, useState } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import { ServerStyleSheet, StyleSheetManager } from 'styled-components'
import Loader from '@/components/ui/loader-11'

function StyleRegistry({ children }) {
  const [sheet] = useState(() => new ServerStyleSheet())
  useServerInsertedHTML(() => {
    const styles = sheet.getStyleElement()
    sheet.instance.clearTag()
    return <>{styles}</>
  })
  if (typeof window !== 'undefined') return children
  return <StyleSheetManager sheet={sheet.instance}>{children}</StyleSheetManager>
}

const MIN_MS = 1200
const MAX_MS = 5000
const FADE_MS = 400

export default function LoadingScreen() {
  const [state, setState] = useState('show')

  useEffect(() => {
    let min
    const leave = () => setState((s) => (s === 'show' ? 'leave' : s))
    const ready = () => { min = setTimeout(leave, Math.max(0, MIN_MS - performance.now())) }
    if (document.readyState === 'complete') ready()
    else window.addEventListener('load', ready, { once: true })
    const max = setTimeout(leave, MAX_MS)
    return () => { window.removeEventListener('load', ready); clearTimeout(min); clearTimeout(max) }
  }, [])

  useEffect(() => {
    if (state !== 'leave') return
    const t = setTimeout(() => setState('done'), FADE_MS)
    return () => clearTimeout(t)
  }, [state])

  if (state === 'done') return null
  return (
    <StyleRegistry>
      <div
        id="loading-screen"
        role="status"
        aria-label="Loading"
        style={{
          position: 'fixed', inset: 0, zIndex: 10000, display: 'grid', placeItems: 'center', background: 'var(--bg)',
          opacity: state === 'leave' ? 0 : 1, pointerEvents: state === 'leave' ? 'none' : 'auto', transition: `opacity ${FADE_MS}ms ease`,
        }}
      >
        <Loader />
      </div>
      <noscript><style>{'#loading-screen{display:none!important}'}</style></noscript>
    </StyleRegistry>
  )
}
