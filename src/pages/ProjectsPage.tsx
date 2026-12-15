import { motion } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects } from '../data/profile'
import { useSpotlight } from '../hooks/useSpotlight'

export function ProjectsPage() {
  const cardSpotlight = useSpotlight()
  return (
    <div className="projects-page">
      <section className="projects-hero">
        <motion.div
          className="projects-hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1>Machine learning projects</h1>
          <p>
            An academic project using air pollution data to explore data preparation,
            predictive models, and model evaluation.
          </p>
          <a className="projects-hero-link" href="#project-list">
            View project
            <ArrowDown size={16} />
          </a>
        </motion.div>

        <aside className="projects-hero-facts" aria-label="Project overview">
          <div>
            <span>Project count</span>
            <strong>{projects.length}</strong>
          </div>
          <div>
            <span>Project type</span>
            <strong>Academic</strong>
          </div>
          <div>
            <span>Focus</span>
            <strong>Air pollution prediction</strong>
          </div>
        </aside>
      </section>

      <section className="project-list" id="project-list" aria-label="Project list">
        <div className="project-list-heading">
          <h2>Project work</h2>
          <p>Data preparation, model comparison, and prediction.</p>
        </div>

        {projects.map((project) => (
          <article
            className="project-card project-feature"
            {...cardSpotlight}
            key={project.slug}
          >
            <div className="project-card-main">
              <div className="project-card-meta">
                <span>{project.category}</span>
                <span>{project.type}</span>
              </div>
              <h2>{project.title}</h2>
              <p className="project-card-description">{project.shortDescription}</p>

              <div className="project-technologies" aria-label="Technologies used">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <Link
                className="project-card-link"
                to={`/projects/${project.slug}`}
                aria-label={`Read the case study for ${project.title}`}
              >
                Read case study
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <aside className="project-method" aria-label="Project method">
              <p>Project method</p>
              <ol>
                {project.features.slice(1, 4).map((feature, index) => (
                  <li key={feature}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <strong>{feature}</strong>
                  </li>
                ))}
                {project.finalModel ? (
                  <li className="project-method-result">
                    <span>Result</span>
                    <strong>{project.finalModel}</strong>
                  </li>
                ) : null}
              </ol>
            </aside>
          </article>
        ))}
      </section>

      <section className="projects-next">
        <div>
          <h2>Discuss the project</h2>
          <p>For questions about the project or my work, get in touch.</p>
        </div>
        <Link to="/contact">
          Contact Kiruthika
          <ArrowUpRight size={18} />
        </Link>
      </section>
    </div>
  )
}
