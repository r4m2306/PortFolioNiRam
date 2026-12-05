import { profile } from '@/src/data/site'
export const dynamic = 'force-static'
export default function robots() { return { rules: { userAgent: '*', allow: '/' }, sitemap: `${profile.siteUrl}/sitemap.xml` } }
