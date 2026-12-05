import { useEffect, useState } from 'react'

let request

function load() {
  let counted = false
  try { counted = sessionStorage.getItem('visited') === '1' } catch {}
  return fetch('/api/visits', { method: counted ? 'GET' : 'POST' })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (data?.count != null) try { sessionStorage.setItem('visited', '1') } catch {}
      return data?.count ?? null
    })
    .catch(() => null)
}

export default function VisitCount() {
  const [count, setCount] = useState(null)
  useEffect(() => { (request ??= load()).then(setCount) }, [])
  if (count == null) return null
  return <> · {count.toLocaleString('en-US')} {count === 1 ? 'visit' : 'visits'}</>
}
