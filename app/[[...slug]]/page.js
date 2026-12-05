import { notFound } from 'next/navigation'
import App from '@/src/App'
import { pages } from '@/src/data/site'

const toPath = (slug) => '/' + (slug?.join('/') ?? '')

export function generateStaticParams() {
  return Object.keys(pages).map((p) => ({ slug: p.split('/').filter(Boolean) }))
}
export async function generateMetadata({ params }) {
  const path = toPath((await params).slug)
  const { title, description } = pages[path] ?? pages['/']
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, type: 'website', siteName: 'Rhammzthienne Tindoy', images: ['/og-image.png'] },
    twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
  }
}
export default async function Page({ params }) {
  const path = toPath((await params).slug)
  if (!pages[path]) notFound()
  return <App path={path} />
}
