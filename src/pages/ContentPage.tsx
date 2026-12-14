import { ArrowLeft } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { profile } from '../data/profile'

const pageContent: Record<string, { label: string; title: string; copy: string }> = {
  '/blog': {
    label: 'Technical notes',
    title: 'Learning out loud.',
    copy: 'Notes on software engineering, Machine Learning, and AI will be added as I document practical lessons and projects.',
  },
  '/lab': {
    label: 'Experiments',
    title: 'AI work in progress.',
    copy: 'Practical AI and Generative AI prototypes will appear here after they are implemented. Planned ideas are not presented as finished projects.',
  },
  '/now': {
    label: 'Learning journey',
    title: 'Building toward AI engineering.',
    copy: `I am currently learning ${profile.about.technicalInterests.join(', ')}.`,
  },
}

export function ContentPage() {
  const location = useLocation()
  const content = pageContent[location.pathname]

  return (
    <section className="content-page">
      <p className="content-page-index">{content?.label ?? 'Not found'}</p>
      <h1>{content?.title ?? 'Page not found'}</h1>
      <p className="content-page-copy">
        {content?.copy ?? 'This page does not exist. Use the link below to return to the portfolio.'}
      </p>
      <Link className="text-action" to="/">
        <ArrowLeft size={16} />
        Back to home
      </Link>
    </section>
  )
}
