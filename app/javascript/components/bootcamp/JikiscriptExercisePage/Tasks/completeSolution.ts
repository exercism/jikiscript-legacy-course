// There is no server tracking completion, so completing an exercise only
// shows the congratulations modal.
export async function completeSolution(_url: string): Promise<{
  next_exercise: NextExercise | null
  next_level_idx: number | null
  completed_level_idx: number | null
}> {
  return {
    next_exercise: null,
    next_level_idx: null,
    completed_level_idx: null,
  }
}

export type NextExercise = {
  slug: string
  title: string
  description: string
  project: {
    slug: string
    title: string
    description: string
  }
  solve_url: string
}

// example
// {
//   "slug": "manual-solve",
//   "title": "Manually solve a maze",
//   "description": "Manually solve a maze",
//   "project": {
//       "slug": "maze",
//       "title": "Maze",
//       "description": "Use then implement a basic maze"
//   }
// }
