import { motion } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../data/profile'

export function AboutPage() {
  const { about } = profile

  return (
    <div className="about-page">
      <section className="about-hero">
        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1>
            Software engineer,
            <span>AI in focus.</span>
          </h1>
        </motion.div>

        <motion.div
          className="about-statement"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
        >
          <p>{about.statement}</p>
          <a href="#journey" aria-label="Scroll to career journey">
            <ArrowDown size={18} />
            Journey
          </a>
        </motion.div>
      </section>

      <section className="about-details">
        <div className="detail-block education-block">
          <p className="detail-label">Education</p>
          {about.education.map((item) => (
            <article
              key={`${item.institution}-${item.year}`}
            >
              <span className="detail-year">{item.year}</span>
              <h2>{item.degree}</h2>
              <p>{item.institution}</p>
              {item.grade ? <p>{item.grade}</p> : null}
            </article>
          ))}
        </div>

        <div className="detail-block interests-block">
          <p className="detail-label">Curiosity</p>
          <div className="interest-columns">
            <div>
              <span>Currently learning</span>
              <ul>
                {about.technicalInterests.map((interest) => (
                  <li key={interest}>{interest}</li>
                ))}
              </ul>
            </div>
            <div>
              <span>Outside work</span>
              <ul>
                {about.personalInterests.map((interest) => (
                  <li key={interest}>{interest}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="timeline-section" id="journey">
        <div className="timeline-heading">
          <h2>Building on software engineering for AI.</h2>
        </div>

        <div className="timeline">
          {about.experience.map((entry) => (
            <article
              className="timeline-entry"
              key={`${entry.organization}-${entry.period}`}
            >
              <div className="timeline-period">{entry.period}</div>
              <div className="timeline-marker">
                <span />
              </div>
              <div className="timeline-content">
                <p className="timeline-location">{entry.location}</p>
                <h3>{entry.role}</h3>
                <p className="timeline-company">{entry.organization}</p>
                <p className="timeline-summary">{entry.summary}</p>
                <div className="timeline-tech">
                  {entry.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about-next">
        <h2>From software foundations to intelligent applications.</h2>
        <Link to="/projects">
          View projects
          <ArrowUpRight size={20} />
        </Link>
      </section>
    </div>
  )
}
