import { useEffect, useState } from 'react'

// The app is served as static files, so routes live in the URL hash
// (#/, #/projects/maze, #/projects/maze/exercises/manual-solve) and need no
// server configuration.
export type Route =
  | { page: 'projects' }
  | { page: 'project'; projectSlug: string }
  | { page: 'exercise'; projectSlug: string; exerciseSlug: string }
  | { page: 'not-found' }

export function parseRoute(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean)
  if (parts.length === 0) return { page: 'projects' }
  if (parts[0] === 'projects' && parts.length === 2)
    return { page: 'project', projectSlug: parts[1] }
  if (parts[0] === 'projects' && parts[2] === 'exercises' && parts.length === 4)
    return { page: 'exercise', projectSlug: parts[1], exerciseSlug: parts[3] }
  return { page: 'not-found' }
}

export const projectPath = (projectSlug: string) => `#/projects/${projectSlug}`
export const exercisePath = (projectSlug: string, exerciseSlug: string) =>
  `#/projects/${projectSlug}/exercises/${exerciseSlug}`

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash))

  useEffect(() => {
    const onHashChange = (event: HashChangeEvent) => {
      const previous = parseRoute(new URL(event.oldURL).hash)
      const next = parseRoute(window.location.hash)

      // The editors keep their state in module-level stores. Moving to or from
      // an exercise reloads the page so every exercise starts clean.
      if (previous.page === 'exercise' || next.page === 'exercise') {
        window.location.reload()
        return
      }
      setRoute(next)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return route
}
