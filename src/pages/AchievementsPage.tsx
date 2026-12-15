import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { certifications } from '../data/profile'

export function AchievementsPage() {
  const awsAchievement = certifications.find(
    (certification) => certification.issuer === 'Amazon Web Services (AWS)',
  )
  const googleBadges = certifications.filter(
    (certification) => certification.issuer === 'Google Cloud Skills Boost',
  )

  return (
    <div className="achievements-page">
      <section className="achievements-hero">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1>Achievements</h1>
        </motion.div>
        <p className="achievements-intro">
          Cloud learning milestones from Amazon Web Services and Google Cloud Skills Boost.
        </p>
      </section>

      <div className="achievements-groups">
        {awsAchievement ? (
          <section className="achievement-group" aria-labelledby="aws-achievement-heading">
            <div className="achievement-group-heading">
              <h2 id="aws-achievement-heading">Amazon Web Services</h2>
              <p>{awsAchievement.issued}</p>
            </div>
            <div className="achievement-group-content">
              <h3>{awsAchievement.title}</h3>
              <div className="certificate-skills">
                {awsAchievement.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
              {awsAchievement.credentialUrl ? (
                <a
                  className="achievement-credential-link"
                  href={awsAchievement.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View credential: ${awsAchievement.title}`}
                >
                  View credential
                  <ArrowUpRight size={16} />
                </a>
              ) : null}
            </div>
          </section>
        ) : null}

        <section className="achievement-group" aria-labelledby="google-achievements-heading">
          <div className="achievement-group-heading">
            <h2 id="google-achievements-heading">Google Cloud Skills Boost</h2>
            <p>{googleBadges.length} skill badges earned in 2023</p>
          </div>
          <ol className="achievement-badge-list">
            {googleBadges.map((badge, index) => (
              <li key={`${badge.title}-${badge.issued}`}>
                <div className="achievement-badge-meta">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <span>{badge.issued}</span>
                </div>
                <h3>{badge.title}</h3>
                <div className="certificate-skills">
                  {badge.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
                {badge.credentialUrl ? (
                  <a
                    className="achievement-credential-link"
                    href={badge.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View credential: ${badge.title}`}
                  >
                    View credential
                    <ArrowUpRight size={16} />
                  </a>
                ) : null}
              </li>
            ))}
          </ol>
        </section>
      </div>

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
