import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowDown, ArrowUp, ArrowUpRight, Code2 } from 'lucide-react'
import {
  certifications,
  profile,
  projects,
  resumePdfUrl,
  skillCategories,
} from '../data/profile'
import { submitContactMessage } from '../services/contactSubmission'

const enter = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
}

export function HomePage() {
  const [name, setName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submissionState, setSubmissionState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [submissionStatus, setSubmissionStatus] = useState('')
  const sheetEndpointConfigured = Boolean(
    import.meta.env.VITE_GOOGLE_SHEETS_WEB_APP_URL?.trim(),
  )

  const featuredProject = projects[0]
  const currentExp = profile.about.experience[0]
  const education = profile.about.education[0]
  const awsCert = certifications.find((c) => c.issuer.includes('Amazon'))
  const gcpCerts = certifications.filter((c) => !c.issuer.includes('Amazon'))

  const handleContactSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (submissionState === 'submitting') return

    const form = e.currentTarget
    if (!form.reportValidity()) return

    const data = new FormData(form)
    const senderName = String(data.get('name') ?? '').trim()
    setSubmissionState('submitting')
    setSubmissionStatus('Saving your message…')

    try {
      await submitContactMessage({
        name: senderName,
        email: String(data.get('email') ?? '').trim(),
        subject: `Portfolio inquiry from ${senderName}`,
        message: String(data.get('message') ?? '').trim(),
        website: String(data.get('website') ?? ''),
      })
      setSubmissionState('success')
      setSubmissionStatus('Your message was saved to the Google Sheet.')
      form.reset()
      setName('')
      setSenderEmail('')
      setMessage('')
    } catch (error) {
      setSubmissionState('error')
      setSubmissionStatus(
        error instanceof Error
          ? error.message
          : 'Could not save your message. Please email me directly.',
      )
    }
  }

  return (
    <div className="us-page">
      {/* 01 — Hero */}
      <section className="us-section us-hero" id="top">
        <div className="us-hero-grid">
          <motion.div
            className="us-hero-copy"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="us-h1">{profile.name}</h1>
            <p className="us-meta-line">{profile.headline} · {profile.location}</p>
            <p className="us-lead">
              <strong>{profile.homeHeadline}</strong>
              <br />
              {profile.introduction}
            </p>
            <div className="us-actions">
              <Link className="us-btn-primary" to="/projects">
                Explore AI Projects
                <ArrowUpRight size={16} strokeWidth={1.6} />
              </Link>
              <a className="us-btn-quiet" href={resumePdfUrl} target="_blank" rel="noreferrer">
                Download Resume
                <ArrowUpRight size={15} strokeWidth={1.5} />
              </a>
            </div>
          </motion.div>

          <div className="us-hero-stage" aria-hidden="true" />
        </div>

        <a className="us-scroll-cue" href="#focus">
          <ArrowDown size={14} strokeWidth={1.5} />
          <span>Scroll</span>
        </a>
      </section>

      {/* 02 — AI engineering journey */}
      <section className="us-section us-focus" id="focus">
        <div className="us-split-left">
          <div className="us-stage-empty" aria-hidden="true" />
          <motion.div className="us-col" {...enter}>
            <div className="us-section-index">01</div>
            <h2 className="us-h2">AI engineering journey</h2>
            <p className="us-sublead">
              Building on professional software development and an academic machine-learning project while learning to create practical AI applications.
            </p>
            <div className="us-rows">
              {profile.focus.map((item, i) => (
                <div className="us-row" key={item.name}>
                  <span className="us-row-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{item.name}</h3>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 03 — About (3D object splits symmetrically) */}
      <section className="us-section us-about" id="about">
        <motion.div className="us-about-grid" {...enter}>
          <div className="us-col">
            <div className="us-section-index">02</div>
            <h2 className="us-h2">Software foundations, intelligent future</h2>
            <p className="us-body">{profile.about.statement}</p>
          </div>

          <div className="us-about-facts">
            <div className="us-fact-block">
              <span className="us-label">Education</span>
              <h3>{education.degree}</h3>
              <p>{education.institution}</p>
              <span className="us-mono">
                {education.year}
                {education.grade ? ` · ${education.grade}` : ''}
              </span>
            </div>
            <div className="us-fact-block">
              <span className="us-label">Career direction</span>
              <h3>Software to AI engineering</h3>
              <p>Building on Python and .NET experience while developing skills in machine learning and Generative AI.</p>
            </div>
            <div className="us-fact-block">
              <span className="us-label">Currently learning</span>
              <p>{profile.about.technicalInterests.join(' · ')}</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 04 — Experience (3D orbital ring widens into horizontal rail) */}
      <section className="us-section us-experience" id="experience">
        <motion.div className="us-wide" {...enter}>
          <div className="us-section-head">
            <div className="us-section-index">03</div>
            <h2 className="us-h2">Experience</h2>
          </div>

          <article className="us-surface-panel">
            <div className="us-exp-top">
              <div>
                <span className="us-label">{currentExp.organization}</span>
                <h3>{currentExp.role}</h3>
              </div>
              <div className="us-exp-right">
                <span>{currentExp.period}</span>
                <span>{currentExp.location} · {currentExp.employmentType}</span>
              </div>
            </div>

            <p className="us-body">{currentExp.summary}</p>

            <div className="us-exp-split">
              <div>
                <span className="us-label">Responsibilities</span>
                <ul className="us-list">
                  {(currentExp.responsibilities ?? []).slice(0, 5).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <span className="us-label">Environment</span>
                <p className="us-inline-meta">{currentExp.technologies.join(' · ')}</p>
                <div className="us-sub-link-wrap">
                  <Link className="us-btn-quiet" to="/experience">
                    Full role record
                    <ArrowUpRight size={15} strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            </div>
          </article>
        </motion.div>
      </section>

      {/* 05 — Skills */}
      <section className="us-section us-skills" id="skills">
        <motion.div className="us-wide" {...enter}>
          <div className="us-section-head">
            <div className="us-section-index">04</div>
            <h2 className="us-h2">Technical skills</h2>
          </div>

          <div className="us-skills-table">
            {skillCategories.map((cat) => (
              <div className="us-skill-row" key={cat.title}>
                <div className="us-skill-name">
                  <h3>{cat.title}</h3>
                  <span>{cat.subtitle}</span>
                </div>
                <p className="us-skill-values">{cat.skills.join(' · ')}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 06 — Selected Work */}
      <section className="us-section us-work" id="work">
        <motion.div className="us-split-right" {...enter}>
          <div className="us-col">
            <div className="us-section-index">05</div>
            <h2 className="us-h2">{featuredProject.title}</h2>
            <p className="us-meta-line">
              {featuredProject.type} · {featuredProject.category}
            </p>
            <p className="us-body">{featuredProject.shortDescription}</p>

            <div className="us-kv-grid">
              <div>
                <span className="us-label">Final model</span>
                <strong>{featuredProject.finalModel}</strong>
              </div>
              <div>
                <span className="us-label">Stack</span>
                <span>{featuredProject.technologies.join(', ')}</span>
              </div>
            </div>

            <div className="us-actions">
              <Link className="us-btn-primary" to={`/projects/${featuredProject.slug}`}>
                Read case study
                <ArrowUpRight size={16} strokeWidth={1.6} />
              </Link>
              <a
                className="us-btn-quiet"
                href={featuredProject.github}
                target="_blank"
                rel="noreferrer"
              >
                <Code2 size={15} strokeWidth={1.5} />
                Source on GitHub
              </a>
            </div>
          </div>

          <div className="us-stage-empty" aria-hidden="true" />
        </motion.div>
      </section>

      {/* 07 — Achievements */}
      <section className="us-section us-certs" id="certifications">
        <motion.div className="us-wide" {...enter}>
          <div className="us-section-head">
            <div className="us-section-index">06</div>
            <h2 className="us-h2">Achievements</h2>
            <p className="us-achievement-intro">
              Cloud learning milestones from Amazon Web Services and Google Cloud Skills Boost.
            </p>
          </div>

          {awsCert ? (
            <div className="us-featured-cert">
              <div>
                <h3>{awsCert.title}</h3>
                <p>{awsCert.issuer}</p>
              </div>
              <span className="us-mono">{awsCert.issued}</span>
            </div>
          ) : null}

          <div className="us-cert-group-heading">
            <h3 className="us-cert-group-label">Google Cloud Skills Boost</h3>
            <p className="us-cert-group-note">
              {gcpCerts.length} skill badges earned in 2023
            </p>
          </div>

          <div className="us-cert-list">
            {gcpCerts.map((cert, i) => (
              <div className="us-cert-row" key={cert.title}>
                <span className="us-row-num">{String(i + 1).padStart(2, '0')}</span>
                <h4>{cert.title}</h4>
                <span className="us-mono">{cert.issued}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 08 — Contact */}
      <section className="us-section us-contact" id="contact">
        <motion.div className="us-wide" {...enter}>
          <div className="us-contact-grid">
            <div className="us-contact-info">
              <div className="us-section-index">07</div>
              <h2 className="us-h2">Connect about AI and software</h2>
              <p className="us-body">
                Open to junior AI, machine-learning, and Generative AI opportunities, as well as software engineering roles.
              </p>

              <a className="us-email-link" href={`mailto:${profile.email}`}>
                {profile.email}
                <ArrowUpRight size={18} strokeWidth={1.5} />
              </a>

              <div className="us-contact-meta">
                <div>
                  <span className="us-label">Location</span>
                  <span>{profile.location}</span>
                </div>
                <div>
                  <span className="us-label">Profiles</span>
                  <div className="us-contact-socials">
                    {profile.socials
                      .filter((s) => s.label !== 'Email')
                      .map((s) => (
                        <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                          {s.label}
                        </a>
                      ))}
                    <Link to="/resume">Resume</Link>
                  </div>
                </div>
              </div>
            </div>

            <form
              className="us-form"
              onSubmit={handleContactSubmit}
              aria-busy={submissionState === 'submitting'}
            >
              <input
                className="contact-honeypot"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <div className="us-form-pair">
                <label className="us-field">
                  <span>Name</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={name}
                    maxLength={100}
                    required
                    disabled={submissionState === 'submitting'}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
                <label className="us-field">
                  <span>Email</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    value={senderEmail}
                    maxLength={160}
                    required
                    disabled={submissionState === 'submitting'}
                    onChange={(e) => setSenderEmail(e.target.value)}
                  />
                </label>
              </div>
              <label className="us-field">
                <span>Message</span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Role, team, or project details"
                  value={message}
                  maxLength={3000}
                  required
                  disabled={submissionState === 'submitting'}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>
              {sheetEndpointConfigured ? (
                <p className="us-form-note">
                  Your contact details and message are saved in a private Google Sheet for follow-up.
                </p>
              ) : null}
              <div className="us-form-foot">
                <button
                  type="submit"
                  className="us-btn-primary"
                  disabled={submissionState === 'submitting'}
                >
                  {submissionState === 'submitting' ? 'Saving message' : 'Send message'}
                  <ArrowUpRight size={16} strokeWidth={1.6} />
                </button>
                <p
                  className="us-form-status"
                  data-state={submissionState}
                  role="status"
                  aria-live="polite"
                >
                  {submissionStatus}
                </p>
              </div>
            </form>
          </div>

          <footer className="us-footer">
            <span>{profile.name} · {profile.location}</span>
            <a className="us-top-link" href="#top">
              Back to top
              <ArrowUp size={13} strokeWidth={1.5} />
            </a>
          </footer>
        </motion.div>
      </section>
    </div>
  )
}
