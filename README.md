# Jikiscript legacy course

This is a static copy of the Exercism Bootcamp exercises (Jikiscript, JavaScript, CSS and frontend), so former bootcamp students can finish them after the bootcamp is removed from the Exercism website. It's live at https://og-bootcamp.exercism.org.

The site has no server and makes no API calls. The only state is the student's latest code for each exercise, saved in the browser's `localStorage`. If a student clears their browser data, their code will be lost. Every exercise is open: the site has no progress, locking or completion state, and "Complete Exercise" only shows the congratulations modal.

## What's included

The site has 148 exercises in 25 projects. It leaves out:

- `javascript-fundamentals/exportable-maze` and `maze/maze-creator`, which are in `bootcamp_content/` but were never listed in their projects on the website.
- The drawing page, the custom function editor, the concept pages, the levels and the dashboard.

## Known limitations

- The 3 exercises in the Library project depend on the custom function editor, so they only pass with the whole example solution in the editor.
- The example solutions for `drawing/rainbow-ball`, `space-invaders/aliens-evolved` and `time/railway-time` fail. The faults are in the examples, and they came across unchanged from the website.
- 8 projects have no icon in the `website-icons` repo (assorted, coffee-thoughts, javascript-fundamentals, library, mona-lisa, oop-puzzles, positioned-patterns and style-puzzles), so they show a generic icon.
- A few exercises load outside resources by design, such as `random.dog` in `assorted/good-boy` and Google Fonts in `exercism-widgets`.
- Frontend exercise pages log "runCode is not defined on iframe" to the console. The website's original code logs the same warning.

## Commands

- `pnpm install` installs the dependencies.
- `pnpm build` builds the exercise data from `bootcamp_content/` and writes the static site to `dist/`.
- `pnpm dev` serves the app with hot reloading.
- `pnpm preview` serves the contents of `dist/`.

## Where things came from

The code was copied from the `exercism/website` repo (`origin/main` at the time of copying):

- `bootcamp_content/projects/` holds the exercise content.
- `app/javascript/components/bootcamp/` holds the exercise pages.
- `app/javascript/interpreter/` holds the Jikiscript interpreter.
- `app/javascript/components/common/`, `hooks/` and `utils/` hold the few shared files the exercise pages import.
- `app/css/` holds the bootcamp stylesheet, and `tailwind.config.js` and `postcss.config.js` are the website's configs.

The app itself lives in `src/`:

- `scripts/build-content.mjs` replaces the Rails code that built the page props. It turns the Markdown into HTML and reads tasks, stubs and config into `src/generated/`.
- `src/content.ts` loads one exercise's props and fills `{{EXERCISE:project/exercise}}` placeholders in stubs with the student's saved code.
- `src/router.ts` is a small hash router (`#/`, `#/projects/maze`, `#/projects/maze/exercises/manual-solve`), so the files can be hosted anywhere.
- `src/pages/` holds the projects index, the project page and the exercise page.

## Assets

`public/images/` holds icons and images copied from the website (`app/images`) and from the `website-icons` repo (`bootcamp/` and `tracks/`). `public/bootcamp/images/` holds the images that exercises reference as `/bootcamp/images/...`, copied from the `exercism/images` repo. These absolute paths only work if the site is served from the root of its host.

## Changes from the website's code

The copied code is mostly unchanged. These are the changes:

- `submitCode` and `completeSolution` do nothing, and custom functions are an empty list.
- Links to the dashboard, levels and next exercise go to the projects index.
- Stubs that contain `{{EXERCISE:project/exercise}}` are filled with the student's saved code for that earlier exercise.
- The CSS exercise page starts its editor panel at half the screen width (up to 800px), and the result boxes shrink to fit. On the website the panel started at a fixed 800px, which squeezed the instructions on laptop screens.
- CSS and frontend readonly ranges are clamped to the length of the stub.
- A few small type and import fixes let the code build outside the website.

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages, using `.github/workflows/deploy.yml`. `public/CNAME` sets the custom domain.

- **DNS:** Cloudflare has a CNAME record from `og-bootcamp.exercism.org` to `exercism.github.io`, set to "DNS only". GitHub can only issue and renew its HTTPS certificate if the record points straight at GitHub. If the record were proxied, the renewal would fail after about 90 days, and Cloudflare's Full (strict) SSL mode would then show visitors a 526 error.
- **HTTPS:** the repo's Pages settings use GitHub Actions as the source and have "Enforce HTTPS" on.
- **Permissions:** the `exercism-agent[bot]` app can push here, but it can't change Pages settings. Those need an org admin.
- **Hosting at the root:** student CSS refers to images as `/bootcamp/images/...`, so the site must be served from the root of its domain.
- **URLs:** pages use hash URLs (`#/projects/maze`), so the host needs no rewrite rules.

## Licence

Copyright (c) 2026 Exercism. All rights reserved. See `LICENCE.md`.
