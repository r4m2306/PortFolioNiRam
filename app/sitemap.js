import { pages, profile } from '@/src/data/site'
export const dynamic = 'force-static'
export default function sitemap() { return Object.keys(pages).map((p) => ({ url: profile.siteUrl + p, priority: p === '/' ? 1 : 0.8 })) }
