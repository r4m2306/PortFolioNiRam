import { promises as fs } from 'node:fs'
import path from 'node:path'

export const dynamic = 'force-dynamic'

const KEY = 'portfolio:visits'
const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN
const file = path.join(process.cwd(), '.data', 'visits.json')

async function redis(command) {
  const res = await fetch(`${url}/${command}/${KEY}`, { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' })
  if (!res.ok) throw new Error('Redis request failed')
  return Number((await res.json()).result ?? 0)
}

let queue = Promise.resolve()
function local(add) {
  const task = queue.then(async () => {
    let count = 0
    try { count = JSON.parse(await fs.readFile(file, 'utf8')).count || 0 } catch {}
    if (add) {
      count += 1
      await fs.mkdir(path.dirname(file), { recursive: true })
      await fs.writeFile(file, JSON.stringify({ count }))
    }
    return count
  })
  queue = task.catch(() => {})
  return task
}

async function respond(add) {
  try {
    if (url && token) return Response.json({ count: await redis(add ? 'incr' : 'get') })
    if (process.env.VERCEL) return Response.json({ count: null })
    return Response.json({ count: await local(add) })
  } catch {
    return Response.json({ count: null }, { status: 503 })
  }
}

export const GET = () => respond(false)
export const POST = () => respond(true)
