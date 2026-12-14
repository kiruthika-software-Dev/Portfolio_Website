import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/profile'

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return (
      <section className="project-not-found">
        <p>Project not found</p>
        <h1>This project has not been published.</h1>
        <Link to="/projects">
          <ArrowLeft size={18} />
          Back to projects
        </Link>
      </section>
    )
  }

  return (
    <div className="project-detail">
      <section className="project-detail-hero">
        <Link className="project-back" to="/projects">
          <ArrowLeft size={16} />
          Projects
        </Link>
        <p className="project-detail-type">
          {project.type} · {project.category}
        </p>
        <h1>{project.title}</h1>
        <p className="project-detail-summary">{project.shortDescription}</p>
        <div className="project-detail-actions">
          {project.github ? (
            <a href={project.github} target="_blank" rel="noreferrer">
              Source code
              <ArrowUpRight size={18} />
            </a>
          ) : null}
          {project.liveDemo ? (
            <a href={project.liveDemo} target="_blank" rel="noreferrer">
              Live demo
              <ArrowUpRight size={18} />
            </a>
          ) : (
            <span>Live demo pending</span>
          )}
        </div>
      </section>

      <section className="project-detail-section project-overview">
        <p className="project-detail-label">Overview</p>
        <div>
          <h2>Problem</h2>
          <p>{project.problem}</p>
          <h2>Objective</h2>
          <p>{project.objective}</p>
        </div>
      </section>

      <section className="project-detail-section project-features">
        <p className="project-detail-label">Features</p>
        <ul>
          {project.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </section>

      <section className="project-detail-section project-implementation">
        <p className="project-detail-label">Implementation</p>
        <div>
          <h2>My contribution</h2>
          <ul>
            {project.contribution.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {project.finalModel ? (
            <div className="final-model">
              <span>Final model</span>
              <strong>{project.finalModel}</strong>
            </div>
          ) : null}
        </div>
      </section>

      <section className="project-detail-section project-evidence">
        <p className="project-detail-label">Evidence</p>
        <div>
          <div>
            <span>Dataset</span>
            <strong>{project.datasetStatus}</strong>
          </div>
          <div>
            <span>Verified metrics</span>
            <strong>{project.metricsStatus}</strong>
          </div>
          <div>
            <span>Screenshots</span>
            <strong>{project.screenshotStatus}</strong>
          </div>
        </div>
      </section>

      <section className="project-detail-section project-tech">
        <p className="project-detail-label">Technology</p>
        <div>
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </section>

      <section className="project-detail-section project-future">
        <p className="project-detail-label">Future improvements</p>
        <ul>
          {project.futureImprovements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}
