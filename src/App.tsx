import React, { useEffect } from 'react'
import { useRoute } from './router'
import { ProjectsIndexPage } from './pages/ProjectsIndexPage'
import { ProjectPage } from './pages/ProjectPage'
import { ExercisePage } from './pages/ExercisePage'

export function App() {
  const route = useRoute()

  switch (route.page) {
    case 'projects':
      return <ProjectsIndexPage />
    case 'project':
      return <ProjectPage projectSlug={route.projectSlug} />
    case 'exercise':
      return (
        <ExercisePage
          projectSlug={route.projectSlug}
          exerciseSlug={route.exerciseSlug}
        />
      )
    default:
      return <NotFound />
  }
}

function NotFound() {
  return (
    <Layout bodyClass="controller-projects action-index">
      <div className="lg-container py-40">
        <h1 className="text-h2 mb-8">Page not found</h1>
        <a href="#/" className="btn-s btn-primary">
          Back to projects
        </a>
      </div>
    </Layout>
  )
}

// Sets the classes that the bootcamp CSS keys its page styles off.
export function Layout({
  bodyClass,
  children,
}: {
  bodyClass: string
  children: React.ReactNode
}) {
  useEffect(() => {
    const classes = `namespace-bootcamp ${bodyClass}`.split(' ')
    document.body.classList.add(...classes)
    return () => document.body.classList.remove(...classes)
  }, [bodyClass])

  return (
    <>
      <header className="c-site-header">
        <div className="lg-container">
          <div className="container">
            <img src="./images/bootcamp/exercism-face-light.svg" alt="" />
            <a href="#/" className="content">
              <strong className="font-semibold">Exercism</strong> Bootcamp
            </a>
          </div>
        </div>
      </header>
      {children}
    </>
  )
}
