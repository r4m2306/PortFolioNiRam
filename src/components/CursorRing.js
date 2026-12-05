import { useEffect, useRef } from 'react'

const SIZE = 34
const GROWN = 52
const LERP = 0.18

export default function CursorRing() {
  const ring = useRef(null)
  useEffect(() => {
    const ok = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!ok.matches) return
    const el = ring.current
    let x = -100, y = -100, tx = x, ty = y, s = 1, ts = 1, frame = 0, seen = false

    const draw = () => {
      x += (tx - x) * LERP; y += (ty - y) * LERP; s += (ts - s) * LERP
      el.style.transform = `translate3d(${x - SIZE / 2}px, ${y - SIZE / 2}px, 0) scale(${s})`
      const settled = Math.abs(tx - x) < 0.1 && Math.abs(ty - y) < 0.1 && Math.abs(ts - s) < 0.002
      frame = settled ? 0 : requestAnimationFrame(draw)
    }
    const kick = () => { if (!frame) frame = requestAnimationFrame(draw) }
    const move = (e) => {
      tx = e.clientX; ty = e.clientY
      if (!seen) { x = tx; y = ty; seen = true }
      ts = e.target.closest?.('a, button, [data-cursor-grow]') ? GROWN / SIZE : 1
      el.style.opacity = '1'
      kick()
    }
    const hide = () => { el.style.opacity = '0'; seen = false }

    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
    }
  }, [])
  return <div ref={ring} className="cursor-ring" aria-hidden="true" />
}
