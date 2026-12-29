import { useState } from 'react'
import {
  PROJECT_CATEGORIES,
  PROJECT_PLACEHOLDERS,
  type ProjectCategory,
} from '../data/portfolio'
import { FolderTemplateIcon } from './Icons'

type FilterValue = 'Semua' | ProjectCategory

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<FilterValue>('Semua')

  const visibleProjects =
    selectedCategory === 'Semua'
      ? PROJECT_PLACEHOLDERS
      : PROJECT_PLACEHOLDERS.filter((project) => project.category === selectedCategory)

  return (
    <section id="projects" className="section" tabIndex={-1}>
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Projects</p>
          <h2 className="section-title">Project showcase &amp; documentation slots</h2>
          <p className="section-lead">
            Structured placeholders reserved for real case studies across IT infrastructure,
            hardware troubleshooting, system deployment, backend development, and DevOps.
          </p>
        </div>

        <div className="projects-notice" role="note">
          <span>
            No fabricated screenshots, client names, or results are displayed here. Each slot
            is ready to be replaced with verified project documentation.
          </span>
          <span className="badge badge-secondary">Placeholders Active</span>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className="filter-btn"
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <p className="visually-hidden" role="status" aria-live="polite">
          Showing {visibleProjects.length}{' '}
          {visibleProjects.length === 1 ? 'project slot' : 'project slots'}
          {selectedCategory === 'Semua' ? '' : ` in ${selectedCategory}`}.
        </p>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article key={project.id} className="project-card">
              <div className="project-preview-slot" aria-hidden="true">
                <div className="project-slot-inner">
                  <FolderTemplateIcon width={22} height={22} />
                  <span>Documentation Pending</span>
                </div>
              </div>

              <div className="project-body">
                <div className="project-meta">
                  <span className="project-id tabular-nums">{project.index}</span>
                  <span className="badge badge-secondary">{project.category}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>

                <dl className="project-spec">
                  <div className="project-spec-row">
                    <dt>Scope</dt>
                    <dd>{project.scopePlaceholder}</dd>
                  </div>
                  <div className="project-spec-row">
                    <dt>Environment / Tools</dt>
                    <dd>{project.toolsPlaceholder}</dd>
                  </div>
                  <div className="project-spec-row">
                    <dt>Outcome</dt>
                    <dd>{project.outcomePlaceholder}</dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
