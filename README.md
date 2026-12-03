# Jikiscript legacy course

This is a static copy of the Exercism Bootcamp exercises (Jikiscript, JavaScript, CSS and frontend), so former students can still solve them after the bootcamp is removed from the Exercism website. It has no server and makes no API calls. The only state is the student's latest code for each exercise, saved in the browser's `localStorage`.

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

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages at https://og-bootcamp.exercism.org, using `.github/workflows/deploy.yml`. `public/CNAME` sets the custom domain.

## Licence

This code comes from the Exercism website and is licensed under the AGPL, like the website. See `LICENCE.md`.
