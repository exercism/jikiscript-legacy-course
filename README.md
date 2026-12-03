# Jikiscript legacy course

This is a static copy of the Exercism Bootcamp exercises (Jikiscript, JavaScript, CSS and frontend). The bootcamp has been removed from the Exercism website, and former bootcamp students use this site to finish its exercises. It's live at https://og-bootcamp.exercism.org.

To deploy a change, push to `main` (see [Deployment](#deployment)).

The site has no server and makes no API calls. It saves the student's latest code for each exercise in the browser's `localStorage`, and saves nothing else. If a student clears their browser data, their code will be lost. Students can open any exercise. The site tracks no progress, and the "Complete Exercise" button shows the congratulations modal and does nothing else.

The content is frozen. We don't plan to add or update exercises.

## What's included

The site has 148 exercises in 25 projects. These parts of the bootcamp are left out:

- `javascript-fundamentals/exportable-maze` and `maze/maze-creator`. They are in `bootcamp_content/`, but the website never listed them in their projects.
- The drawing page, the custom function editor, the concept pages, the levels and the dashboard.

## Known limitations

- The 3 exercises in the Library project need the custom function editor, which this site doesn't include. They pass when the editor contains the whole example solution.
- The example solutions for `drawing/rainbow-ball`, `space-invaders/aliens-evolved` and `time/railway-time` fail their tests. They are unchanged from the website.
- These 8 projects have no icon in the `website-icons` repo, so the site shows a generic icon for them: assorted, coffee-thoughts, javascript-fundamentals, library, mona-lisa, oop-puzzles, positioned-patterns and style-puzzles.
- A few exercises load files from other sites because the exercise needs them, such as `random.dog` in `assorted/good-boy` and Google Fonts in `exercism-widgets`.
- Frontend exercise pages log "runCode is not defined on iframe" to the console. The website logged the same warning, and it's safe to ignore.

## Commands

The build uses Node 24 and pnpm 10.

- `pnpm install` installs the dependencies.
- `pnpm build` builds the exercise data from `bootcamp_content/` and writes the static site to `dist/`.
- `pnpm dev` serves the app with hot reloading.
- `pnpm preview` serves the contents of `dist/`.

## Where things came from

We copied the code from `main` of the `exercism/website` repo on 3 December 2026, at about commit `d2578fc`. The copied files are:

- `bootcamp_content/projects/`, which holds the exercise content.
- `app/javascript/components/bootcamp/`, which holds the exercise pages.
- `app/javascript/interpreter/`, which holds the Jikiscript interpreter.
- `app/javascript/components/common/`, `app/javascript/hooks/` and `app/javascript/utils/`, which hold the few shared files imported by the exercise pages.
- `app/css/`, which holds the bootcamp stylesheet.
- `tailwind.config.js` and `postcss.config.js`, which are copies of the website's config files.

On the website, Rails prepared each page's data. Here, `scripts/build-content.mjs` does that job at build time. It converts the Markdown to HTML and writes each exercise's tasks, starter code (stubs) and config to `src/generated/`.

The app lives in `src/`:

- `src/content.ts` loads the data for one exercise. Some stubs contain a `{{EXERCISE:project/exercise}}` placeholder, and this file replaces it with the student's saved code for that earlier exercise. The website did this on the server.
- `src/router.ts` is a small router that uses the URL hash (`#/`, `#/projects/maze`, `#/projects/maze/exercises/manual-solve`), so the host needs no rewrite rules.
- `src/pages/` holds the projects index, the project page and the exercise page.

## Assets

`public/images/` holds icons and images copied from the website (`app/images`) and from the `website-icons` repo (`bootcamp/` and `tracks/`).

`public/bootcamp/images/` holds the images that exercises refer to as `/bootcamp/images/...`, copied from the `exercism/images` repo. Students' CSS uses these absolute paths too, so the site must be served from the root of its domain.

## Changes from the website's code

We changed the copied code in these ways:

- `submitCode` and `completeSolution` do nothing. On the website, they sent the student's code and results to the server. The list of custom functions is empty.
- Links to the dashboard, the levels and the next exercise go to the projects index.
- On the CSS exercise page, the editor panel starts at half the screen width, with a maximum of 800px, and the result boxes shrink to fit the space. On the website, the panel always started at 800px, which squeezed the instructions on laptop screens.
- In CSS and frontend exercises, if a stub is shorter than its recorded read-only range, the range is cut to the stub's length. Without this, `mona-lisa/fancy-borders` throws "Invalid line number 24".
- We made a few small changes to TypeScript types and imports so that the code builds outside the website repo.

## Deployment

On every push to `main`, `.github/workflows/deploy.yml` builds the site and deploys it to GitHub Pages. To check a deploy, look at the run in the repo's Actions tab, then load https://og-bootcamp.exercism.org. `public/CNAME` sets the custom domain.

In the repo's Pages settings, the source is GitHub Actions and "Enforce HTTPS" is on. The `exercism-agent[bot]` app can push to this repo, but changing the Pages settings needs an Exercism org admin.

Cloudflare has a CNAME record from `og-bootcamp.exercism.org` to `exercism.github.io`, set to "DNS only". Keep it that way. GitHub issues and renews the site's HTTPS certificate when the record points straight at GitHub. If someone turns on Cloudflare's proxy, GitHub will fail to renew the certificate, and once it expires (within about 90 days) Cloudflare's Full (strict) SSL mode will show visitors a 526 error.

## Licence

Copyright (c) 2026 Exercism. All rights reserved. See `LICENCE.md`.
