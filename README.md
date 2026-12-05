# Rhammzthienne Tindoy: portfolio

Next.js, React Router DOM, JavaScript (ES6) and Tailwind CSS.

## Run on localhost
Double-click `start.bat`, or run `npm install` then `npm run dev` and open http://localhost:3000.

## Edit your details
Everything is in `src/data/site.js` (LinkedIn URL, domain, projects, services, tools).

To show an email address on the Contact page, create a file named `.env.local`
containing `NEXT_PUBLIC_CONTACT_EMAIL=your address`, then restart.

## Publish
Repository: https://github.com/r4m2306/PortFolioNiRam

Import the repository in Vercel. `npm run build` is the build command.

## Visit counter
- On your computer the count is saved in `.data/visits.json`.
- On Vercel, add an Upstash Redis database from the project's Storage tab and connect it,
  so `KV_REST_API_URL` and `KV_REST_API_TOKEN` are set. Then redeploy.
  Until then the visit count stays hidden.
- It counts one visit per browser tab session. It is not a count of unique people.
