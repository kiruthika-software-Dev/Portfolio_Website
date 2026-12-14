import { motion } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../data/profile'

export function ExperiencePage() {
  const experience = profile.about.experience

  return (
    <div className="experience-page">
      <section className="experience-hero">
        <motion.div
          className="experience-heading"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1>
            Software engineering,
            <span>building toward AI.</span>
          </h1>
        </motion.div>

        <motion.a
          className="experience-scroll"
          href="#roles"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
        >
          View role
          <ArrowDown size={18} />
        </motion.a>
      </section>

      <section className="experience-roles" id="roles">
        {experience.map((entry) => (
          <article className="experience-role" key={`${entry.organization}-${entry.role}`}>
            <div className="role-rail">
              <span>{entry.period}</span>
              <span>{entry.location}</span>
            </div>

            <div
              className="role-main"
            >
              <div className="role-header">
                <div>
                  <p>{entry.organization}</p>
                  <h2>{entry.role}</h2>
                </div>
                <span className="employment-type">{entry.employmentType}</span>
              </div>

              <p className="role-summary">{entry.summary}</p>

              <div className="role-tech">
                <p>Working stack</p>
                <div>
                  {entry.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
              </div>

              <div className="role-details">
                <div>
                  <p className="role-detail-heading">Responsibilities</p>
                  <ul>
                    {entry.responsibilities?.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="role-detail-heading">Contributions</p>
                  <ul>
                    {entry.contributions?.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {entry.achievements?.length ? (
                <div className="role-achievements">
                  <p className="role-detail-heading">Professional growth</p>
                  {entry.achievements.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
              ) : null}
            </div>
          </article>
        ))}
      </section>

      <section className="experience-next">
        <h2>More roles and verified outcomes belong here next.</h2>
        <Link to="/projects">
          Explore projects
          <ArrowUpRight size={20} />
        </Link>
      </section>
    </div>
  )
}
