export const profile = {
  name: 'Rhammzthienne Tindoy',
  fullName: 'Rhammzthienne R. Tindoy',
  handle: '@r4m2306',
  siteUrl: 'https://www.rams.ninja',
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
  facebook: 'https://www.facebook.com/ramreturn0',
  linkedin: 'https://www.linkedin.com/in/rhammzthienne-tindoy-a3310a401/',
  discord: 'ssob01',
  github: 'https://github.com/r4m2306',
  resume: '/resume.pdf',
  formspreeId: 'xaeozvnb',
  school: 'Holy Cross of Davao College',
  degree: 'BS in Information Technology, 3rd year',
  location: 'Davao City, Philippines',
}

export const pages = {
  '/': { label: 'Home', title: 'Rhammzthienne Tindoy | Full Stack, Web, App and Game Developer', description: 'Portfolio of Rhammzthienne Tindoy, a full stack, web, app and game developer and BSIT student in Davao City, Philippines.' },
  '/projects': { label: 'Projects', title: 'Projects | Rhammzthienne Tindoy', description: 'Web apps, an Android app and Minecraft Bedrock add-on work by Rhammzthienne Tindoy.' },
  '/services': { label: 'Services', title: 'Services | Rhammzthienne Tindoy', description: 'Full stack, web, mobile app and game development services by Rhammzthienne Tindoy.' },
  '/about': { label: 'About', title: 'About | Rhammzthienne Tindoy', description: 'About Rhammzthienne Tindoy, a 3rd year BSIT student at Holy Cross of Davao College.' },
  '/contact': { label: 'Contact', title: 'Contact | Rhammzthienne Tindoy', description: 'Send Rhammzthienne Tindoy a message about internships, OJT or development work.' },
}

export const projects = [
  { title: 'Origins PE', kind: 'Minecraft Bedrock add-on', image: '/images/project-origins.webp', alt: 'Origins PE artwork showing the Human and Nitwit origin banners',
    text: 'An add-on by r4isen1920 that brings the Origins mod to Bedrock Edition. I contributed as a developer, building and debugging origin powers such as Vampire and Zeus.',
    tech: ['TypeScript', 'Minecraft Script API', 'Regolith'], url: 'https://www.curseforge.com/minecraft-bedrock/addons/originspe-be-add-on-1-2', action: 'View on CurseForge' },
  { title: '3-Day Track Program', kind: 'Physical health monitoring', image: '/images/project-health.webp', alt: 'Screen of the 3-Day Track health monitoring program',
    text: 'Log physical health activity over three days and see your progress at a glance. My role: developer.',
    tech: [], url: 'https://3daytracking-web.vercel.app/', action: 'Open the live site' },
  { title: 'Student Directory', kind: 'Multi-page web app', image: '/images/project-directory.webp', alt: 'Screen of the multi-page Student Directory',
    text: 'Browse and manage student records, with a list page and a detail page for each student. A school project built with two classmates.',
    tech: [], url: 'https://studentdirectory-web.vercel.app', action: 'Open the live site' },
]

export const inProgress = [
  { title: 'MealMate', text: 'An Android app being built with create, read, update and delete features and Firebase.' },
  { title: 'Anime Aura', text: 'A Minecraft Bedrock add-on with leveling auras, particle effects and a custom Aura Bracelet.' },
]

export const services = [
  { icon: 'stack', title: 'Full stack development', text: 'The screens people use, the logic behind them and the database that stores their data.' },
  { icon: 'web', title: 'Web development', text: 'Responsive, readable websites that load quickly and can be found on search engines.' },
  { icon: 'app', title: 'App development', text: 'Android apps built in Android Studio.' },
  { icon: 'game', title: 'Game development', text: 'Minecraft Bedrock add-ons: abilities, items, menus, sounds and particle effects.' },
]

export const tools = [
  { name: 'Notion', slug: 'notion', color: '#000000', mono: true },
  { name: 'Claude', slug: 'claude', color: '#D97757' },
  { name: 'VS Code', slug: 'vscode', color: '#007ACC' },
  { name: 'HTML', slug: 'html', color: '#E34F26' },
  { name: 'Tailwind CSS', slug: 'tailwind', color: '#06B6D4' },
  { name: 'JavaScript', slug: 'javascript', color: '#F7DF1E' },
  { name: 'TypeScript', slug: 'typescript', color: '#3178C6' },
  { name: 'React', slug: 'react', color: '#61DAFB' },
  { name: 'Next.js', slug: 'nextjs', color: '#000000', mono: true },
  { name: 'Java', slug: 'java', color: '#E76F00' },
  { name: 'MySQL', slug: 'mysql', color: '#4479A1', dim: true },
  { name: 'GitHub', slug: 'github', color: '#181717', mono: true },
  { name: 'Android Studio', slug: 'androidstudio', color: '#3DDC84' },
  { name: 'Firebase', slug: 'firebase', color: '#FFCA28' },
]
