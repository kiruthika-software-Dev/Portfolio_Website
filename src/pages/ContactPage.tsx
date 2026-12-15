import { useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Copy, Check } from 'lucide-react'
import { profile } from '../data/profile'
import { MotionButton } from '../components/MotionControls'
import { submitContactMessage } from '../services/contactSubmission'

export function ContactPage() {
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState(false)
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const sheetEndpointConfigured = Boolean(
    import.meta.env.VITE_GOOGLE_SHEETS_WEB_APP_URL?.trim(),
  )

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitState === 'submitting') return

    const form = event.currentTarget

    if (!form.reportValidity()) {
      setStatus('Please complete all required fields.')
      return
    }

    const data = new FormData(form)
    setSubmitState('submitting')
    setStatus('Saving your message…')

    try {
      await submitContactMessage({
        name: String(data.get('name') ?? '').trim(),
        email: String(data.get('email') ?? '').trim(),
        subject: String(data.get('subject') ?? '').trim(),
        message: String(data.get('message') ?? '').trim(),
        website: String(data.get('website') ?? ''),
      })
      setSubmitState('success')
      setStatus('Your message was saved to the Google Sheet.')
      form.reset()
    } catch (error) {
      setSubmitState('error')
      setStatus(
        error instanceof Error
          ? error.message
          : 'Could not save your message. Please email me directly.',
      )
    }
  }

  async function copyEmail() {
    await navigator.clipboard.writeText(profile.email)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1>
            Start with
            <span>a conversation.</span>
          </h1>
        </motion.div>

        <motion.div
          className="contact-intro"
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.12 }}
        >
          <p>
            For junior AI, machine-learning, and Generative AI opportunities,
            software engineering roles, or a conversation about practical AI applications.
          </p>
          <a href="#contact-form">
            Write a message
            <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </section>

      <section className="contact-layout" id="contact-form">
        <div className="contact-direct">
          <p className="contact-detail-label">Direct</p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <MotionButton type="button" className="copy-email" onClick={copyEmail}>
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span key="copied" initial={{ opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -3 }} transition={{ duration: 0.12 }}>
                  <Check size={16} /> Copied
                </motion.span>
              ) : (
                <motion.span key="copy" initial={{ opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -3 }} transition={{ duration: 0.12 }}>
                  <Copy size={16} /> Copy email
                </motion.span>
              )}
            </AnimatePresence>
          </MotionButton>

          <div className="contact-socials">
            {profile.socials
              .filter((social) => social.label !== 'Email')
              .map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {social.label}
                  <ArrowUpRight size={16} />
                </a>
              ))}
          </div>
        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
          aria-busy={submitState === 'submitting'}
        >
          <p className="contact-detail-label">Compose</p>

          {sheetEndpointConfigured ? (
            <p className="contact-form-note">
              Your contact details and message are saved in a private Google Sheet for follow-up.
            </p>
          ) : null}
          <input
            className="contact-honeypot"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />

          <label>
            <span>Name</span>
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              placeholder="Your name"
              disabled={submitState === 'submitting'}
            />
          </label>

          <label>
            <span>Email</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              maxLength={160}
              placeholder="you@example.com"
              disabled={submitState === 'submitting'}
            />
          </label>

          <label>
            <span>Subject</span>
            <input
              type="text"
              name="subject"
              required
              maxLength={160}
              placeholder="What would you like to discuss?"
              disabled={submitState === 'submitting'}
            />
          </label>

          <label>
            <span>Message</span>
            <textarea
              name="message"
              required
              maxLength={3000}
              rows={6}
              placeholder="A short description of the role, project, or question"
              disabled={submitState === 'submitting'}
            />
          </label>

          <div className="form-footer">
            <MotionButton
              type="submit"
              disabled={submitState === 'submitting'}
              animate={{ width: submitState === 'submitting' ? 220 : 190 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <AnimatePresence mode="wait" initial={false}>
                {submitState === 'submitting' ? (
                  <motion.span key="submitting" initial={{ opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -3 }} transition={{ duration: 0.12 }}>
                    Saving message
                    <ArrowUpRight size={18} />
                  </motion.span>
                ) : (
                  <motion.span key="idle" initial={{ opacity: 0, y: 3 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -3 }} transition={{ duration: 0.12 }}>
                    Send message
                    <ArrowUpRight size={18} />
                  </motion.span>
                )}
              </AnimatePresence>
            </MotionButton>
            <p
              className="form-status"
              data-state={submitState}
              role="status"
              aria-live="polite"
            >
              {status || 'Use this form to send a message.'}
            </p>
          </div>
        </form>
      </section>
    </div>
  )
}
