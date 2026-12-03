import React from 'react'
import { GraphicalIcon } from '@/components/common/GraphicalIcon'
import { Layout } from '../App'
import { findProject } from '../content'
import { FallbackImage } from "../FallbackImage"
import { exercisePath } from '../router'

export function ProjectPage({ projectSlug }: { projectSlug: string }) {
  const project = findProject(projectSlug)

  if (!project) {
    return (
      <Layout bodyClass="controller-projects action-show">
        <div className="lg-container py-40">
          <h1 className="text-h2 mb-8">Project not found</h1>
          <a href="#/" className="btn-s btn-primary">
            Back to projects
          </a>
        </div>
      </Layout>
    )
  }

  return (
    <Layout bodyClass="controller-projects action-show">
      <div id="page-bootcamp-project">
        <header>
          <div className="c-breadcrumbs">
            <div className="lg-container container">
              <a href="#/">
                <GraphicalIcon icon="bootcamp-projects" />
                <div className="span">Projects</div>
              </a>
              <div className="seperator">/</div>
              <div className="title">{project.title}</div>
            </div>
          </div>

          <div className="lg-container">
            <div className="project-bar">
              <FallbackImage
                src={`./images/bootcamp/projects/${project.slug}.svg`}
                width={64}
                height={64}
                alt=""
              />
              <div className="flex flex-col gap-4">
                <h1>{project.title}</h1>
              </div>
            </div>
          </div>
        </header>

        <div className="lg-container">
          <div
            className="introduction c-prose pb-40 max-w-[800px]"
            dangerouslySetInnerHTML={{ __html: project.introduction_html }}
          />

          <h2 className="font-semibold text-24 mb-16">Exercises</h2>
          <div className="exercises grid grid-cols-3 gap-16 mb-40">
            {project.exercises.map((exercise) => (
              <a
                key={exercise.slug}
                href={exercisePath(project.slug, exercise.slug)}
                className="c-exercise-widget available size-medium"
              >
                <div className="flex items-start">
                  <FallbackImage
                    src={`./images/bootcamp/exercises/${project.slug}/${exercise.slug}.svg`}
                    alt=""
                  />
                  <div className="flex-grow flex flex-col">
                    <div className="flex items-start">
                      <div className="title">
                        <div className="project-title">{project.title}</div>
                      </div>
                    </div>
                    <div className="exercise-title">{exercise.title}</div>
                    <div className="description">{exercise.description}</div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  )
}
