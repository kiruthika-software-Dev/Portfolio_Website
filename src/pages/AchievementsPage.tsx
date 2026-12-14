import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { certifications } from '../data/profile'

export function AchievementsPage() {
  return (
    <div className="achievements-page">
      <section className="achievements-hero">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1>
            Learning,
            <span>verified in progress.</span>
          </h1>
        </motion.div>
      </section>

      <section className="certification-grid" aria-label="Certifications">
        {certifications.map((certification, index) => (
          <article
            className={
              index % 5 === 0
                ? 'certification-card certification-card-featured'
                : 'certification-card'
            }
            key={`${certification.title}-${certification.issued}`}
          >
            <div className="certificate-index">
              <span>{certification.issued}</span>
            </div>
            <h2>{certification.title}</h2>
            <p className="certificate-issuer">{certification.issuer}</p>
            <div className="certificate-skills">
              {certification.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
            {certification.credentialUrl ? (
              <a
                href={certification.credentialUrl}
                target="_blank"
                rel="noreferrer"
              >
                Show credential
                <ArrowUpRight size={16} />
              </a>
            ) : (
              <span className="credential-pending">Credential link pending</span>
            )}
          </article>
        ))}
      </section>

      <section className="achievements-next">
        <h2>Build cloud and AI knowledge into practical work.</h2>
        <Link to="/projects">
          Explore projects
          <ArrowUpRight size={20} />
        </Link>
      </section>
    </div>
  )
}
