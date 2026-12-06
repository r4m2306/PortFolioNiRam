'use client'
import { useEffect, useState } from 'react'
import TopoField from '@/components/ui/topo-field'

export default function SiteBackground() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null
  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true" inert>
      <TopoField mode="auto" className="absolute inset-0" />
    </div>
  )
}
