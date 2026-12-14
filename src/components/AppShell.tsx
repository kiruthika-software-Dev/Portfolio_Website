import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Briefcase, FolderKanban, Home, Mail, Moon, Sun, User } from 'lucide-react'
import { profile } from '../data/profile'
import type { ThemeMode } from './ScrollCoreScene'

const ScrollCoreScene = lazy(() =>
  import('./ScrollCoreScene').then((m) => ({ default: m.ScrollCoreScene })),
)

const navItems = [
  { label: 'Focus', id: 'focus' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Work', id: 'work' },
  { label: 'Credentials', id: 'certifications' },
]

const mobileDockItems = [
  { label: 'Home', id: 'top', icon: Home },
  { label: 'About', id: 'about', icon: User },
  { label: 'Experience', id: 'experience', icon: Briefcase },
  { label: 'Work', id: 'work', icon: FolderKanban },
  { label: 'Contact', id: 'contact', icon: Mail },
]

function getRouteBias(pathname: string): number {
  if (pathname === '/') return -1
  if (pathname.startsWith('/about')) return 0.36
  if (pathname.startsWith('/experience')) return 0.54
  if (pathname.startsWith('/skills')) return 0.20
  if (pathname.startsWith('/projects')) return 0.70
  if (pathname.startsWith('/achievements')) return 0.84
  if (pathname.startsWith('/contact') || pathname.startsWith('/resume')) return 0.96
  return 0.16
}

type AppShellProps = {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('ks-theme')
      return saved === 'light' || saved === 'dark' ? saved : 'dark'
    } catch {
      return 'dark'
    }
  })

  const [activeSection, setActiveSection] = useState('top')
  const [loadPct, setLoadPct] = useState(0)
  const [themeTransitioning, setThemeTransitioning] = useState(false)
  const themeTransitionTimer = useRef<number | null>(null)
  const [loading, setLoading] = useState(() => {
    try {
      return sessionStorage.getItem('portfolio-loaded-v5') !== 'true'
    } catch {
      return true
    }
  })

  const location = useLocation()
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const routeBias = getRouteBias(location.pathname)

  const { scrollYProgress } = useScroll()
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  useEffect(
    () => () => {
      if (themeTransitionTimer.current !== null) {
        window.clearTimeout(themeTransitionTimer.current)
      }
    },
    [],
  )

  // Theme attribute synced to <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('ks-theme', theme)
    } catch {
      // optional
    }
  }, [theme])

  // Track active section while scrolling on home page
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('')
      return
    }
    const ids = ['top', ...navItems.map((n) => n.id), 'contact']
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { threshold: [0.25, 0.5, 0.75], rootMargin: '-12% 0px -30% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [location.pathname])

  // Smooth scroll to hash after route transitions
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1)
      const timer = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
      return () => window.clearTimeout(timer)
    }
    if (location.pathname !== '/') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }
  }, [location.pathname, location.hash])

  // Branded loading sequence
  useEffect(() => {
    if (!loading) return
    const duration = reduceMotion ? 160 : 1450
    const start = performance.now()
    document.documentElement.classList.add('portfolio-loading')

    let raf = 0
    let completionTimeout = 0
    const tick = (now: number) => {
      const elapsed = now - start
      const eased = 1 - Math.pow(1 - Math.min(1, elapsed / duration), 2.4)
      setLoadPct(Math.min(100, Math.round(eased * 100)))
      if (elapsed < duration) {
        raf = requestAnimationFrame(tick)
      } else {
        completionTimeout = window.setTimeout(() => {
          setLoading(false)
          document.documentElement.classList.remove('portfolio-loading')
          try {
            sessionStorage.setItem('portfolio-loaded-v5', 'true')
          } catch {
            // optional
          }
        }, reduceMotion ? 120 : 420)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(completionTimeout)
    }
  }, [loading, reduceMotion])

  const handleSectionClick = (id: string) => {
    if (location.pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      navigate(`/#${id}`)
    }
  }

  const handleThemeChange = (nextTheme: ThemeMode) => {
    if (nextTheme === theme) return
    setTheme(nextTheme)
    if (reduceMotion) return

    if (themeTransitionTimer.current !== null) {
      window.clearTimeout(themeTransitionTimer.current)
    }
    setThemeTransitioning(true)
    themeTransitionTimer.current = window.setTimeout(() => {
      setThemeTransitioning(false)
      themeTransitionTimer.current = null
    }, 700)
  }

  return (
    <div
      className={themeTransitioning ? 'site-shell theme-transitioning' : 'site-shell'}
      data-theme={theme}
    >
      {/* Persistent 3D Sculpted Artifact synced to theme */}
      {!reduceMotion ? (
        <Suspense fallback={null}>
          <ScrollCoreScene routeBias={routeBias} theme={theme} />
        </Suspense>
      ) : null}

      <AnimatePresence>
        {themeTransitioning ? (
          <motion.div
            className="theme-transition-veil"
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(8px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            transition={{
              duration: 0.3,
              ease: [0.23, 1, 0.32, 1],
            }}
            aria-hidden="true"
          />
        ) : null}
      </AnimatePresence>

      {/* Top scroll progress hairline */}
      <motion.div
        className="scroll-progress"
        style={{ scaleX: progressScale, transformOrigin: 'left' }}
      />

      {/* 01 — Branded KS Logo Loading Screen with smooth blur-scale exit */}
      <AnimatePresence>
        {loading ? (
          <motion.div
            className="loader-screen"
            key="loader-screen"
            initial={{ opacity: 1, scale: 1 }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { clipPath: 'inset(0 0 100% 0)' }
            }
            transition={{ duration: reduceMotion ? 0.12 : 0.72, ease: [0.23, 1, 0.32, 1] }}
            role="status"
            aria-live="polite"
            aria-label={`Loading ${profile.name} portfolio`}
          >
            <div className="loader-top">
              <span className="loader-brand">KS · Portfolio</span>
              <span className="loader-count">{String(loadPct).padStart(3, '0')}%</span>
            </div>

            <div className="loader-center">
              <div className="loader-logo-frame">
                <img
                  src={`${import.meta.env.BASE_URL}brand/ks-logo-dark-inspired.png`}
                  alt=""
                  className="loader-logo-img loader-logo-dark"
                />
                <img
                  src={`${import.meta.env.BASE_URL}brand/ks-logo-light-vibe.png`}
                  alt=""
                  className="loader-logo-img loader-logo-light"
                />
                <svg className="loader-ring-svg" viewBox="0 0 180 180" aria-hidden="true">
                  <circle
                    cx="90"
                    cy="90"
                    r="84"
                    fill="none"
                    stroke="var(--accent-primary)"
                    strokeWidth="1.5"
                    strokeDasharray="528"
                    strokeDashoffset={Math.round(528 * (1 - loadPct / 100))}
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            <div className="loader-bottom">
              <div className="loader-rule">
                <span style={{ transform: `scaleX(${loadPct / 100})` }} />
              </div>
              <div className="loader-meta-row">
                <span>{profile.name}</span>
                <span>{profile.designation}</span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Top Navigation Bar */}
      <header className="topbar">
        <div className="topbar-inner">
          <Link
            className="brand"
            to="/"
            onClick={(e) => {
              if (location.pathname === '/') {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
            }}
            aria-label="Go to top"
          >
            <span className="brand-logo-wrap">
              <img
                src={`${import.meta.env.BASE_URL}brand/ks-logo-dark-inspired.png`}
                alt=""
                className="brand-logo-img brand-logo-dark"
              />
              <img
                src={`${import.meta.env.BASE_URL}brand/ks-logo-light-vibe.png`}
                alt=""
                className="brand-logo-img brand-logo-light"
              />
            </span>
            <span className="brand-name">{profile.name}</span>
          </Link>

          <nav className="primary-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className={activeSection === item.id ? 'nav-link active' : 'nav-link'}
                onClick={() => handleSectionClick(item.id)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className="nav-contact"
              onClick={() => handleSectionClick('contact')}
            >
              Contact
            </button>
          </nav>

          {/* Sliding Segmented Dark / Light Theme Toggle Bar */}
          <div
            className="theme-switch"
            role="group"
            aria-label="Color theme toggle"
          >
            <button
              type="button"
              className={theme === 'dark' ? 'theme-opt active' : 'theme-opt'}
              onClick={() => handleThemeChange('dark')}
              aria-pressed={theme === 'dark'}
              aria-label="Dark mode"
            >
              {theme === 'dark' ? (
                <motion.span
                  className="theme-thumb"
                  layoutId="theme-thumb"
                  transition={
                    reduceMotion
                      ? { duration: 0.01 }
                      : { type: 'spring', stiffness: 500, damping: 42, bounce: 0 }
                  }
                />
              ) : null}
              <Moon size={13} strokeWidth={1.8} />
              <span className="theme-opt-label">Dark</span>
            </button>
            <button
              type="button"
              className={theme === 'light' ? 'theme-opt active' : 'theme-opt'}
              onClick={() => handleThemeChange('light')}
              aria-pressed={theme === 'light'}
              aria-label="Light mode"
            >
              {theme === 'light' ? (
                <motion.span
                  className="theme-thumb"
                  layoutId="theme-thumb"
                  transition={
                    reduceMotion
                      ? { duration: 0.01 }
                      : { type: 'spring', stiffness: 500, damping: 42, bounce: 0 }
                  }
                />
              ) : null}
              <Sun size={13} strokeWidth={1.8} />
              <span className="theme-opt-label">Light</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={location.pathname}
          className="page-stage"
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.99 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -6, scale: 0.995 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.main>
      </AnimatePresence>

      {/* Tablet & Mobile Liquid-Glass Bottom Navigation Dock */}
      <nav className="mobile-liquid-dock" aria-label="Mobile navigation">
        {mobileDockItems.map(({ label, id, icon: Icon }) => {
          const isHome = location.pathname === '/'
          const isActive =
            id === 'top'
              ? isHome &&
                (!activeSection || activeSection === 'top' || activeSection === 'focus')
              : id === 'about'
                ? location.pathname.startsWith('/about') || (isHome && activeSection === id)
                : id === 'experience'
                  ? location.pathname.startsWith('/experience') || (isHome && activeSection === id)
                  : id === 'work'
                    ? location.pathname.startsWith('/projects') ||
                      (isHome && (activeSection === 'work' || activeSection === 'skills'))
                    : location.pathname.startsWith('/contact') ||
                      location.pathname.startsWith('/resume') ||
                      (isHome && activeSection === id)
          return (
            <button
              key={id}
              type="button"
              className={isActive ? 'dock-item active' : 'dock-item'}
              onClick={() => handleSectionClick(id)}
              aria-current={isActive ? 'true' : undefined}
            >
              {isActive ? (
                <motion.span
                  className="dock-active-pill"
                  layoutId="mobile-dock-pill"
                  transition={
                    reduceMotion
                      ? { duration: 0.01 }
                      : { type: 'spring', stiffness: 500, damping: 42, bounce: 0 }
                  }
                />
              ) : null}
              <span className="dock-icon-motion">
                <Icon size={19} strokeWidth={isActive ? 2 : 1.6} />
              </span>
              <span>{label}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
