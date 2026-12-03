import { camelizeKeysAs } from '@/utils/camelize-keys-as'
import projectsJson from './generated/projects.json'

export type ExerciseListing = {
  id: number
  slug: string
  title: string
  description: string
  language: 'jikiscript' | 'javascript' | 'css' | 'frontend'
  level: number
  idx: number
}

export type ProjectListing = {
  slug: string
  title: string
  description: string
  introduction_html: string
  exercises: ExerciseListing[]
}

export const projects = projectsJson as ProjectListing[]

export const findProject = (slug: string) =>
  projects.find((project) => project.slug === slug)

export const findExercise = (projectSlug: string, slug: string) =>
  findProject(projectSlug)?.exercises.find((exercise) => exercise.slug === slug)

// Each exercise is its own chunk, so only the one being opened is downloaded.
const exerciseModules = import.meta.glob<{ default: any }>(
  './generated/exercises/*.json'
)

// The website kept a student's code on the server, and exercise stubs could
// pull in the student's solutions to earlier exercises via
// {{EXERCISE:project/exercise}}. Here those solutions come from the code
// saved in localStorage. These keys match the ones the editors write.
function readStored(key: string): any {
  try {
    const value = window.localStorage.getItem(key)
    return value ? JSON.parse(value) : null
  } catch {
    return null
  }
}

function previousSolution(
  projectSlug: string,
  slug: string,
  kind: 'jiki' | 'js' | 'html' | 'css'
): string {
  const exercise = findExercise(projectSlug, slug)
  if (!exercise) return ''

  switch (exercise.language) {
    case 'jikiscript':
    case 'javascript':
      return kind === 'jiki' || exercise.language === 'javascript'
        ? readStored(`bootcamp-exercise-${exercise.id}`)?.code ?? ''
        : ''
    case 'css':
      return (
        readStored(`css-editor-code-${exercise.slug}`)?.[`${kind}EditorContent`] ??
        ''
      )
    case 'frontend':
      return (
        readStored(`frontend-editor-code-${exercise.slug}`)?.[
          `${kind}EditorContent`
        ] ?? ''
      )
  }
}

const fill = (text: string | undefined, kind: 'jiki' | 'js' | 'html' | 'css') =>
  (text ?? '').replace(
    /\{\{EXERCISE:([-a-z0-9]+)\/([-a-z0-9]+)\}\}/g,
    (_, project, exercise) => previousSolution(project, exercise, kind)
  )

// The editors trim the stub's trailing whitespace, which can leave a readonly
// range pointing past the end of the document (and makes CodeMirror throw).
function clampRanges(
  ranges: Record<string, { from: number; to: number }[]> | null,
  texts: Record<string, string>
) {
  if (!ranges) return ranges
  const clamped: typeof ranges = {}
  for (const [kind, list] of Object.entries(ranges)) {
    const lines = (texts[kind] ?? '').trim().split('\n').length
    clamped[kind] = list
      .filter((range) => range.from <= lines)
      .map((range) => ({ from: range.from, to: Math.min(range.to, lines) }))
  }
  return clamped
}

export async function loadExercise(projectSlug: string, slug: string) {
  const load = exerciseModules[`./generated/exercises/${projectSlug}--${slug}.json`]
  if (!load) return null

  const props = structuredClone((await load()).default)
  const { language } = props.exercise

  if (language === 'css') {
    props.code.stub.html = fill(props.code.stub.html, 'html')
    props.code.stub.css = fill(props.code.stub.css, 'css')
    props.code.code = JSON.stringify({
      html: props.code.stub.html,
      css: props.code.stub.css,
    })
    props.code.readonly_ranges = clampRanges(props.code.readonly_ranges, props.code.stub)
    props.code.default_readonly_ranges = props.code.readonly_ranges
  } else if (language === 'frontend') {
    props.code.stub.html = fill(props.code.stub.html, 'html')
    props.code.stub.css = fill(props.code.stub.css, 'css')
    props.code.stub.js = fill(props.code.stub.js, 'js')
    props.code.code = JSON.stringify(props.code.stub)
    props.code.readonly_ranges = clampRanges(props.code.readonly_ranges, props.code.stub)
    props.code.default_readonly_ranges = props.code.readonly_ranges
  } else {
    props.code.stub = fill(props.code.stub, language === 'jikiscript' ? 'jiki' : 'js')
    props.code.code = props.code.stub
  }

  return { language: language as ExerciseListing['language'], props: camelizeKeysAs<any>(props) }
}
