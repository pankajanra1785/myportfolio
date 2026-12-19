# Pankaj Upadhayay — portfolio

A static portfolio built with Vite, React, TypeScript, Tailwind, GSAP ScrollTrigger and Lenis. The landscape, skyline and metro illustrations are original SVGs.

## Run

Use Node.js 18 or later. Install dependencies and start the development server:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. For the production build:

```sh
npm run build && npm run preview
```

## Capture real project footage

The site displays a project preview only if its real screenshot or recording exists. There are no substitute preview cards. Install Playwright's Chromium browser and run the capture script on a computer with internet access:

```sh
npx playwright install chromium
npm run capture
```

The script visits each website, writes a JPEG screenshot and a WebM scroll recording into `public/work/`, and reports `OK` or `FAILED` for each project. A site that blocks automated access may still need to be captured separately. Existing real captures remain intact if a subsequent capture fails. Run the capture before a production build so the files are included in `dist/`.

## Edit and deploy

Change the content and project media paths in `src/data/content.ts`. Empty LinkedIn and GitHub URLs are hidden. The phone number and the résumé PDF are not included in the published page or the build output.

Scene layers live in `public/scene/` and scroll timing lives in `src/hooks/useSceneMotion.ts`. Reduced-motion users receive static landscape layers and sky fades.

For Vercel or Netlify, use `npm run build` and publish `dist/`. The Vite base path is relative for deployment under a subdirectory.
