# Vishnu Prakash Dwivedi: portfolio

Live: https://vishnu-dwivedi-portfolio.vercel.app

Next.js 16, React 19, TypeScript and Tailwind CSS 4. Builds to a static site.

## Run

Install Node.js LTS from https://nodejs.org, then:

    npm install
    npm run dev

Open http://localhost:3000.

## Edit

All text, projects and links are in `src/data/profile.ts`.

## Test

    npm test

## Complaint demo

Rules in `src/lib/triage.ts` mask personal details and set urgency. If the visitor turns it on, `src/lib/router.worker.ts` downloads the `all-MiniLM-L6-v2` model from Hugging Face and its engine from jsDelivr (about 30 MB), then picks the team by comparing the message with `src/lib/examples.ts`. There is no server or API key.

## Resume PDF

`public/resume.pdf` is the full resume, made outside this repository, with the phone number removed because the site is public. Replace the file when the resume changes. The `/resume` page is a shorter web version built from `profile.ts`.

## Publish

`npm run build` writes the finished site to `out/`. Upload that folder to any static host, or import the repository in Vercel.

Set `NEXT_PUBLIC_SITE_URL=https://your-domain` so link previews use the right image address (Vercel does this by itself).

For a GitHub project page, set `NEXT_PUBLIC_BASE_PATH=/repository-name` before building, and add an empty `.nojekyll` file to the published folder.

## Images

`node scripts/images.mjs <photo> <screenshots folder>` regenerates the WebP files in `public/`.
