import { ArrowUpRight, Printer } from 'lucide-react'
import {
  certifications,
  profile,
  projects,
  resumePdfUrl,
  skillCategories,
} from '../data/profile'

export function ResumePage() {
  return (
    <div className="resume-page">
      <section className="resume-toolbar" aria-label="Resume actions">
        <p>Resume / CV</p>
        <div>
          <a href={resumePdfUrl} target="_blank" rel="noreferrer">
            View or download PDF
            <ArrowUpRight size={16} />
          </a>
          <button type="button" onClick={() => window.print()}>
            <Printer size={16} />
            Print
          </button>
        </div>
      </section>

      <article className="resume-document">
        <header className="resume-header">
          <div>
            <p>{profile.headline}</p>
            <h1>{profile.name}</h1>
          </div>
          <div className="resume-contact">
            <span>{profile.location}</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            {profile.socials
              .filter((social) => social.label !== 'Email')
              .map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                  {social.label}
                </a>
              ))}
          </div>
        </header>

        <section className="resume-summary">
          <h2>Profile</h2>
          <p>{profile.introduction}</p>
        </section>

        <section className="resume-section resume-experience">
          <h2>Experience</h2>
          {profile.about.experience.map((entry) => (
            <article key={`${entry.organization}-${entry.role}`}>
              <div className="resume-role-heading">
                <div>
                  <h3>{entry.role}</h3>
                  <p>{entry.organization} · {entry.location}</p>
                </div>
                <span>{entry.period}</span>
              </div>
              <p>{entry.summary}</p>
              <ul>
                {entry.responsibilities?.slice(0, 4).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </section>

        <section className="resume-section resume-education">
          <h2>Education</h2>
          {profile.about.education.map((item) => (
            <article key={`${item.institution}-${item.year}`}>
              <div className="resume-role-heading">
                <div>
                  <h3>{item.degree}</h3>
                  <p>{item.institution}</p>
                  {item.grade ? <p>{item.grade}</p> : null}
                </div>
                <span>{item.year}</span>
              </div>
            </article>
          ))}
        </section>

        <section className="resume-section resume-skills">
          <h2>Skills</h2>
          <div>
            {skillCategories.map((category) => (
              <article key={category.title}>
                <h3>{category.title}</h3>
                <p>{category.skills.join(' · ')}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="resume-section resume-projects">
          <h2>Projects</h2>
          {projects.map((project) => (
            <article key={project.slug}>
              <div className="resume-role-heading">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.type}</p>
                </div>
                {project.github ? (
                  <a href={project.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                ) : null}
              </div>
              <p>{project.shortDescription}</p>
              <p className="resume-tech">{project.technologies.join(' · ')}</p>
            </article>
          ))}
        </section>

        <section className="resume-section resume-certifications">
          <h2>Selected certifications</h2>
          <ul>
            {certifications.map((certification) => (
              <li key={`${certification.title}-${certification.issued}`}>
                <strong>{certification.title}</strong>
                <span>{certification.issuer} · {certification.issued}</span>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  )
}
