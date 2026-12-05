import '@fontsource/poppins/400.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'
import './globals.css'
import { profile } from '@/src/data/site'
import LoadingScreen from '@/src/components/LoadingScreen'

export const metadata = { metadataBase: new URL(profile.siteUrl), authors: [{ name: profile.fullName }], icons: { icon: '/icon.svg' } }
export const viewport = { width: 'device-width', initialScale: 1 }

const boot = `try{var d=document.documentElement,t=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');d.dataset.theme=t}catch(e){}`

const person = {
  '@context': 'https://schema.org', '@type': 'Person', name: profile.name, alternateName: profile.fullName,
  jobTitle: 'Full Stack Developer', url: profile.siteUrl, image: `${profile.siteUrl}/images/avatar.webp`,
  sameAs: [profile.facebook, profile.github, profile.linkedin].filter(Boolean),
  address: { '@type': 'PostalAddress', addressLocality: 'Davao City', addressCountry: 'PH' },
  affiliation: { '@type': 'CollegeOrUniversity', name: profile.school },
  knowsAbout: ['Web development', 'Full stack development', 'App development', 'Game development'],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </head>
      <body>
        <LoadingScreen />
        {children}
      </body>
    </html>
  )
}
