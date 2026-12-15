import { motion } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../data/profile'

export function ExperiencePage() {
  const experience = profile.about.experience
  const currentRole = experience[0]

  return (
    <div className="experience-page">
      <section className="experience-hero">
        <motion.div
          className="experience-hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1>Software engineering experience</h1>
          <p>
            Professional work in Python, .NET, and SQL Server, with a focus on
            enterprise application workflows and data quality.
          </p>
          <a className="experience-hero-link" href="#work-history">
            View work history
            <ArrowDown size={16} />
          </a>
        </motion.div>

        {currentRole ? (
          <aside className="experience-hero-facts" aria-label="Current role">
            <span>Current role</span>
            <strong>{currentRole.role}</strong>
            <span>{currentRole.organization}</span>
            <span>{currentRole.period}</span>
          </aside>
        ) : null}
      </section>

      <section className="experience-roles" id="work-history">
        <div className="experience-section-heading">
          <h2>Work history</h2>
          <p>
            {experience.length} professional role{experience.length === 1 ? '' : 's'}
          </p>
        </div>

        <div className="experience-records">
          {experience.map((entry) => (
            <article
              className="experience-record"
              key={`${entry.organization}-${entry.role}`}
            >
              <header className="experience-record-header">
                <div>
                  <p>{entry.organization}</p>
                  <h3>{entry.role}</h3>
                </div>
                <div className="experience-record-meta">
                  <span>{entry.period}</span>
                  <span>{entry.location}</span>
                  <span>{entry.employmentType}</span>
                </div>
              </header>

              <p className="experience-record-summary">{entry.summary}</p>

              <div className="experience-record-columns">
                <section>
                  <h4>Responsibilities</h4>
                  <ul>
                    {entry.responsibilities?.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h4>Contributions</h4>
                  <ul>
                    {entry.contributions?.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              </div>

              {entry.achievements?.length ? (
                <section className="experience-growth">
                  <h4>Professional growth</h4>
                  {entry.achievements.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </section>
              ) : null}

              <div className="experience-technologies">
                <h4>Technologies</h4>
                <ul>
                  {entry.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-next">
        <h2>Machine learning project</h2>
        <Link to="/projects">
          View project
          <ArrowUpRight size={20} />
        </Link>
      </section>
    </div>
  )
}
