import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects } from '../data/profile'
import { useSpotlight } from '../hooks/useSpotlight'

export function ProjectsPage() {
  const cardSpotlight = useSpotlight()
  return (
    <div className="projects-page">
      <section className="projects-hero">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1>
            Machine learning,
            <span>from data to prediction.</span>
          </h1>
        </motion.div>
      </section>

      <section className="project-list" aria-label="Project list">
        {projects.map((project) => (
          <article
            className="project-card"
            {...cardSpotlight}
            key={project.slug}
          >
            <div className="project-card-main">
              <p>{project.category}</p>
              <h2>{project.title}</h2>
              <span className="project-type">{project.type}</span>
            </div>
            <p className="project-card-description">{project.shortDescription}</p>
            <Link
              className="project-card-link"
              to={`/projects/${project.slug}`}
              aria-label={`View ${project.title}`}
            >
              View case study
              <ArrowUpRight size={18} />
            </Link>
          </article>
        ))}
      </section>

      <section className="projects-next">
        <h2>AI and software projects will be added when they are ready to share.</h2>
        <Link to="/contact">Start a conversation</Link>
      </section>
    </div>
  )
}
