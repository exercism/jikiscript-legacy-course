// There is no server to send submissions to. The student's latest code is
// kept in localStorage by the exercise page, so this does nothing.
export async function submitCode(_args: {
  code: string
  testResults: {
    status: string
    tests: { slug: string; status: string; bonus?: boolean }[]
  }
  postUrl: string
  readonlyRanges:
    | ReadonlyRange[]
    | { html: ReadonlyRange[]; css: ReadonlyRange[] }
    | { html: ReadonlyRange[]; css: ReadonlyRange[]; js: ReadonlyRange[] }
  customFunctions: string[]
}) {
  return {}
}
