import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { skillCategories } from '../data/profile'

export function SkillsPage() {
  return (
    <div className="skills-page">
      <section className="skills-hero">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1>
            Engineering foundations,
            <span>AI in progress.</span>
          </h1>
        </motion.div>
      </section>

      <section className="skills-grid" aria-label="Skill categories">
        {skillCategories.map((category) => (
          <article
            className={
              category.title === 'Currently learning'
                ? 'skill-category skill-category-learning'
                : 'skill-category'
            }
            key={category.title}
          >
            <div className="skill-category-head">
              <h2>{category.title}</h2>
            </div>
            <p>{category.subtitle}</p>
            <ul>
              {category.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="skills-next">
        <h2>Growing from software engineering into AI.</h2>
        <Link to="/projects">
          Explore projects
          <ArrowUpRight size={20} />
        </Link>
      </section>
    </div>
  )
}
