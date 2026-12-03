import React, { Suspense, useEffect, useState } from 'react'
import { Layout } from '../App'
import { loadExercise } from '../content'

const JikiscriptExercisePage = React.lazy(
  () =>
    import('@/components/bootcamp/JikiscriptExercisePage/JikiscriptExercisePage')
)
const CSSExercisePage = React.lazy(
  () => import('@/components/bootcamp/CSSExercisePage/CSSExercisePage')
)
const FrontendExercisePage = React.lazy(
  () => import('@/components/bootcamp/FrontendExercisePage/FrontendExercisePage')
)

type Loaded = Awaited<ReturnType<typeof loadExercise>>

export function ExercisePage({
  projectSlug,
  exerciseSlug,
}: {
  projectSlug: string
  exerciseSlug: string
}) {
  const [exercise, setExercise] = useState<Loaded | undefined>(undefined)

  useEffect(() => {
    loadExercise(projectSlug, exerciseSlug).then(setExercise)
  }, [projectSlug, exerciseSlug])

  if (exercise === undefined) return null

  if (exercise === null) {
    return (
      <Layout bodyClass="controller-exercises action-show">
        <div className="lg-container py-40">
          <h1 className="text-h2 mb-8">Exercise not found</h1>
          <a href="#/" className="btn-s btn-primary">
            Back to projects
          </a>
        </div>
      </Layout>
    )
  }

  const { language, props } = exercise
  document.title = `${props.exercise.title} - Exercism Bootcamp`

  return (
    <Layout bodyClass="controller-exercises action-edit">
      <Suspense fallback={null}>
        {language === 'css' ? (
          <CSSExercisePage {...props} />
        ) : language === 'frontend' ? (
          <FrontendExercisePage {...props} />
        ) : (
          <JikiscriptExercisePage {...props} />
        )}
      </Suspense>
    </Layout>
  )
}
