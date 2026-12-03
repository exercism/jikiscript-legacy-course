import React from 'react'
import { GraphicalIcon } from '@/components/common/GraphicalIcon'
import { Layout } from '../App'
import { projects } from '../content'
import { FallbackImage } from "../FallbackImage"
import { projectPath } from '../router'

export function ProjectsIndexPage() {
  return (
    <Layout bodyClass="controller-projects action-index">
      <div id="page-bootcamp-projects">
        <header>
          <div className="c-breadcrumbs">
            <div className="lg-container container">
              <div className="title">
                <GraphicalIcon icon="bootcamp-projects" />
                Projects
              </div>
            </div>
          </div>

          <div className="lg-container">
            <div className="title-bar">
              <h1 className="font-semibold text-20 mb-8">Projects</h1>
              <p className="text-18 max-w-[850px]">
                The Exercism Bootcamp has been removed from Exercism. This is a
                static copy of its exercises. Your code is saved in this
                browser only.
              </p>
            </div>
          </div>
        </header>

        <div className="lg-container pb-40">
          <div className="grid grid-cols-3 gap-8">
            {projects.map((project) => (
              <a
                key={project.slug}
                href={projectPath(project.slug)}
                className="c-project-widget available"
              >
                <div className="flex items-start">
                  <FallbackImage
                    src={`./images/bootcamp/projects/${project.slug}.svg`}
                    alt=""
                  />
                  <div className="flex flex-col flex-grow">
                    <div className="flex items-start">
                      <div className="title">{project.title}</div>
                    </div>
                    <div className="description">{project.description}</div>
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
