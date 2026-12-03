// Builds the data that the website used to get from Rails (see
// app/helpers/react_components/bootcamp/*.rb, app/models/bootcamp/* and
// app/commands/bootcamp/solution/generate_stub.rb) from bootcamp_content/.
// The output goes to src/generated/ and is imported by the app at build time.
import fs from 'node:fs'
import path from 'node:path'
import { Marked } from 'marked'

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const CONTENT = path.join(ROOT, 'bootcamp_content/projects')
const OUT = path.join(ROOT, 'src/generated')

// Same order as the website's db/bootcamp_seeds.rb.
const PROJECT_ORDER = `drawing maze weather golf library space-invaders time
rock-paper-scissors number-puzzles string-puzzles tic-tac-toe breakout wordle
data-puzzles oop-puzzles coffee-thoughts mona-lisa style-puzzles
javascript-fundamentals flexy-flags gridded-glory positioned-patterns snake
exercism-widgets assorted`.split(/\s+/)

const read = (p) => (fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null)
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'))

// ---- Markdown (port of app/commands/markdown/*) ----------------------------

const parameterize = (s) =>
  s
    .normalize('NFKD')
    .replace(/[^\x00-\x7F]/g, '')
    .replace(/[^a-zA-Z0-9\-_]+/gi, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase()

const NOTE_FENCES = ['exercism/note', 'exercism/caution', 'exercism/advanced']
const titleize = (s) => s.charAt(0).toUpperCase() + s.slice(1)
const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function markdownToHtml(text) {
  if (!text || !text.trim()) return ''
  const headingCounts = {}

  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }) {
        // The website strips h1s and lowers every other heading by one level.
        if (depth === 1) return ''
        const level = Math.min(depth + 1, 6)
        const inner = this.parser.parseInline(tokens)
        const plain = tokens.map((t) => t.raw ?? t.text ?? '').join('')
        const base = `h-${parameterize(plain.replace(/[`*_]/g, ''))}`
        const n = headingCounts[base] || 0
        headingCounts[base] = n + 1
        const id = n === 0 ? base : `${base}-${n}`
        return `<h${level} id="${id}">${inner}</h${level}>\n`
      },
      code({ text: code, lang }) {
        const info = (lang || '').trim()
        if (NOTE_FENCES.includes(info)) {
          const type = info.split('/')[1]
          return `<div class="c-textblock-${type}"><div class="c-textblock-header">${titleize(type)}</div><div class="c-textblock-content">${marked.parse(code)}</div></div>\n`
        }
        return `<pre><code class="language-${escapeHtml(info || 'plain')}">${escapeHtml(code)}\n</code></pre>\n`
      },
      link({ href, title, tokens }) {
        const inner = this.parser.parseInline(tokens)
        // Links to pages of the old bootcamp (custom functions, concepts,
        // levels) no longer exist, so only the text is kept.
        if (/^\/bootcamp\//.test(href)) return inner
        const external = /^https?:\/\//.test(href)
        const attrs = external ? ' target="_blank" rel="noreferrer"' : ''
        const t = title ? ` title="${escapeHtml(title)}"` : ''
        return `<a href="${escapeHtml(href)}"${t}${attrs}>${inner}</a>`
      },
    },
  })

  return localiseAssets(marked.parse(text))
}

// Images used by the content were served from the website's asset host. They
// are copied into public/images/bootcamp/, and "./" keeps the path working
// wherever the app is hosted.
const localiseAssets = (html) =>
  html
    .replaceAll('https://assets.exercism.org/bootcamp/', './images/bootcamp/')
    .replaceAll('https://assets.exercism.org/tracks/', './images/tracks/')
    // Site assets carry a content hash in their name, e.g. concepts-1a2b...svg
    .replace(
      /https:\/\/assets\.exercism\.org\/assets\/(graphics|icons)\/([a-z0-9-]+?)-[0-9a-f]{40}\.svg/g,
      './images/$1/$2.svg'
    )

// ---- Content ---------------------------------------------------------------

const fileContents = (dir, name) => read(path.join(dir, name))

const projectSlugs = fs.readdirSync(CONTENT).filter((s) => fs.statSync(path.join(CONTENT, s)).isDirectory())
projectSlugs.sort((a, b) => {
  const ia = PROJECT_ORDER.indexOf(a)
  const ib = PROJECT_ORDER.indexOf(b)
  return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib) || a.localeCompare(b)
})

// Overwrite in place: deleting the folder first breaks a running `pnpm dev`.
fs.mkdirSync(path.join(OUT, 'exercises'), { recursive: true })

const LINKS = {
  postSubmission: '',
  completeSolution: '',
  projectsIndex: '#/',
  dashboardIndex: '#/',
  bootcampLevelUrl: '#/',
}
const snakeLinks = () => ({
  post_submission: '',
  complete_solution: '',
  projects_index: LINKS.projectsIndex,
  dashboard_index: LINKS.dashboardIndex,
  bootcamp_level_url: LINKS.bootcampLevelUrl,
})

const NORMALIZE_CSS_CSS = `
      * {box-sizing:content-box}
      button,hr,inputp{overflow:visible}progress,sub,sup{vertical-align:baseline}[type=checkbox],[type=radio],legend{box-sizing:border-box;padding:0}html{line-height:1.15;-webkit-text-size-adjust:100%}body, .--jiki-faux-body{margin:0}details,main{display:block}h1{font-size:2em;margin:.67em 0}hr{box-sizing:content-box;height:0}code,kbd,pre,samp{font-family:monospace,monospace;font-size:1em}a{background-color:transparent}abbr[title]{border-bottom:none;text-decoration:underline;text-decoration:underline dotted}b,strong{font-weight:bolder}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}img{border-style:none}button,input,optgroup,select,textarea{font-family:inherit;font-size:100%;line-height:1.15;margin:0}button,select{text-transform:none}[type=button],[type=reset],[type=submit],button{-webkit-appearance:button}[type=button]::-moz-focus-inner,[type=reset]::-moz-focus-inner,[type=submit]::-moz-focus-inner,button::-moz-focus-inner{border-style:none;padding:0}[type=button]:-moz-focusring,[type=reset]:-moz-focusring,[type=submit]:-moz-focusring,button:-moz-focusring{outline:ButtonText dotted 1px}fieldset{padding:.35em .75em .625em}legend{color:inherit;display:table;max-width:100%;white-space:normal}textarea{overflow:auto}[type=number]::-webkit-inner-spin-button,[type=number]::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}[type=search]::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}[hidden],template{display:none}
      h1,h2,h3,h4,h5,h6,ul,ol,li,p { margin: 0; padding: 0; }
      body, .--jiki-faux-body { font-size: 14px; line-height: 1.3; -webkit-font-smoothing: antialiased; }
      `
const NORMALIZE_CSS_FRONTEND = `
      button,hr,input{overflow:visible}progress,sub,sup{vertical-align:baseline}[type=checkbox],[type=radio],legend{box-sizing:border-box;padding:0}html{line-height:1.15;-webkit-text-size-adjust:100%}body{margin:0}details,main{display:block}h1{font-size:2em;margin:.67em 0}hr{box-sizing:content-box;height:0}code,kbd,pre,samp{font-family:monospace,monospace;font-size:1em}a{background-color:transparent}abbr[title]{border-bottom:none;text-decoration:underline;text-decoration:underline dotted}b,strong{font-weight:bolder}small{font-size:80%}sub,sup{font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}img{border-style:none}button,input,optgroup,select,textarea{font-family:inherit;font-size:100%;line-height:1.15;margin:0}button,select{text-transform:none}[type=button],[type=reset],[type=submit],button{-webkit-appearance:button}[type=button]::-moz-focus-inner,[type=reset]::-moz-focus-inner,[type=submit]::-moz-focus-inner,button::-moz-focus-inner{border-style:none;padding:0}[type=button]:-moz-focusring,[type=reset]:-moz-focusring,[type=submit]:-moz-focusring,button:-moz-focusring{outline:ButtonText dotted 1px}fieldset{padding:.35em .75em .625em}legend{color:inherit;display:table;max-width:100%;white-space:normal}textarea{overflow:auto}[type=number]::-webkit-inner-spin-button,[type=number]::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}[type=search]::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}summary{display:list-item}[hidden],template{display:none}
      h1,h2,h3,h4,h5,h6,ul,ol,li,p { margin: 0; padding: 0; }
      body { font-size: 14px; line-height: 1.3 }
      `

const projects = []
let nextId = 1

for (const projectSlug of projectSlugs) {
  const pdir = path.join(CONTENT, projectSlug)
  const pconfig = readJson(path.join(pdir, 'config.json'))
  const exercises = pconfig.exercises.map((slug) => {
    const dir = path.join(pdir, 'exercises', slug)
    const config = readJson(path.join(dir, 'config.json'))
    return { slug, dir, config }
  })
  exercises.sort((a, b) => a.config.level - b.config.level || a.config.idx - b.config.idx)

  const listing = []
  for (const { slug, dir, config } of exercises) {
    const language = config.language || 'jikiscript'
    const id = nextId++

    // The stub holds {{EXERCISE:project/exercise}} placeholders for the
    // student's earlier solutions. The app fills them in from localStorage.
    const stubOf = (ext) => fileContents(dir, `stub.${ext}`) ?? ''
    const base = {
      project: { slug: projectSlug },
      solution: {
        uuid: `${projectSlug}/${slug}`,
        status: 'in_progress',
        passed_basic_tests: false,
        passed_bonus_tests: false,
      },
      links: snakeLinks(),
    }
    const introduction_html = markdownToHtml(fileContents(dir, 'introduction.md'))
    const editor_config = config.editor_config || {}
    const readonly_ranges = config.readonly_ranges ?? null
    let props

    if (language === 'css') {
      props = {
        ...base,
        exercise: {
          id, slug, title: config.title, language, introduction_html,
          css_checks: config.checks || [],
          html_checks: config.html_checks || [],
          config: {
            title: config.title,
            description: config.description,
            allowed_properties: config.allowed_properties,
            disallowed_properties: config.disallowed_properties,
            expected: {
              html: fileContents(dir, 'example.html'),
              css: fileContents(dir, 'example.css'),
            },
          },
        },
        code: {
          normalize_css: NORMALIZE_CSS_CSS,
          default: { css: fileContents(dir, 'default.css') ?? '' },
          stub: { css: stubOf('css'), html: stubOf('html') },
          should_hide_css_editor: !!editor_config.hide_css,
          should_hide_html_editor: !!editor_config.hide_html,
          aspect_ratio: editor_config.aspect_ratio || 1,
          stored_at: null,
          readonly_ranges,
          default_readonly_ranges: readonly_ranges,
        },
      }
    } else if (language === 'frontend') {
      props = {
        ...base,
        exercise: {
          id, slug, title: config.title, language, introduction_html,
          css_checks: config.checks || [],
          html_checks: config.html_checks || [],
          config: {
            title: config.title,
            description: config.description,
            allowed_properties: config.allowed_properties,
            disallowed_properties: config.disallowed_properties,
            expected: {
              html: fileContents(dir, 'example.html'),
              css: fileContents(dir, 'example.css'),
              js: fileContents(dir, 'example.js'),
            },
          },
        },
        code: {
          normalize_css: NORMALIZE_CSS_FRONTEND,
          default: { css: fileContents(dir, 'default.css') ?? '' },
          stub: { css: stubOf('css'), html: stubOf('html'), js: stubOf('js') },
          aspect_ratio: editor_config.aspect_ratio || 1,
          stored_at: null,
          readonly_ranges,
          default_readonly_ranges: readonly_ranges,
        },
      }
    } else {
      const tasks = (config.tasks || []).map((task, idx) => ({
        ...task,
        instructions_html: markdownToHtml(fileContents(dir, `task-${idx + 1}.md`)),
      }))
      props = {
        ...base,
        exercise: {
          id, slug, title: config.title, language, introduction_html, tasks,
          config: {
            title: config.title,
            description: config.description,
            project_type: config.project_type,
            tests_type: config.tests_type,
            interpreter_options: config.interpreter_options,
            stdlib_functions: config.stdlib_functions,
            exercise_functions: config.exercise_functions,
            exercise_classes: config.exercise_classes,
          },
          test_results: null,
        },
        code: {
          stub: stubOf(language === 'jikiscript' ? 'jiki' : 'js'),
          stored_at: null,
          readonly_ranges,
          default_readonly_ranges: readonly_ranges,
        },
        // Custom functions need the server, so there are none.
        custom_functions: { selected: [], for_interpreter: [] },
      }
    }

    // Config files and example solutions also point at the old asset host.
    fs.writeFileSync(
      path.join(OUT, 'exercises', `${projectSlug}--${slug}.json`),
      localiseAssets(JSON.stringify(props))
    )
    listing.push({
      id,
      slug,
      title: config.title,
      description: config.description,
      language,
      level: config.level,
      idx: config.idx,
    })
  }

  projects.push({
    slug: projectSlug,
    title: pconfig.title,
    description: pconfig.description,
    introduction_html: markdownToHtml(read(path.join(pdir, 'introduction.md'))),
    exercises: listing,
  })
}

fs.writeFileSync(path.join(OUT, 'projects.json'), JSON.stringify(projects, null, 1))
console.log(`Built ${projects.length} projects and ${nextId - 1} exercises`)
