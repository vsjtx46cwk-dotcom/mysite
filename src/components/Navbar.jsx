import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Menu, X, Code2 } from 'lucide-react'
import './Navbar.css'

const links = [
  { label: 'О себе', href: '#about' },
  { label: 'Навыки', href: '#skills' },
  { label: 'Проекты', href: '#projects' },
  { label: 'Контакты', href: '#contact' },
]

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleNav = (href) => {
    setActive(href)
    setMenuOpen(false)
  }

  return (
    <>
      <motion.header
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container navbar__inner">
          <a href="#" className="navbar__logo">
            <div className="navbar__logo-icon">
              <Code2 size={18} />
            </div>
            <span className="navbar__logo-text">
              <span className="navbar__logo-first">Иван</span>
              <span className="navbar__logo-dot">.</span>
              <span className="navbar__logo-last">dev</span>
            </span>
          </a>

          <nav className="navbar__links">
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                className={`navbar__link ${active === l.href ? 'navbar__link--active' : ''}`}
                onClick={() => handleNav(l.href)}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07 }}
              >
                {l.label}
              </motion.a>
            ))}
          </nav>

          <div className="navbar__actions">
            <motion.button
              className="navbar__theme-btn"
              onClick={toggleTheme}
              aria-label="Переключить тему"
              whileTap={{ scale: 0.88 }}
              whileHover={{ scale: 1.08 }}
            >
              <AnimatePresence mode="wait">
                {theme === 'dark' ? (
                  <motion.span key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.25 }}>
                    <Sun size={18} />
                  </motion.span>
                ) : (
                  <motion.span key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.25 }}>
                    <Moon size={18} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <motion.button
              className="navbar__menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Меню"
              whileTap={{ scale: 0.9 }}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="mobile-menu__nav">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  className="mobile-menu__link"
                  onClick={() => handleNav(l.href)}
                  initial={{ opacity: 0, x: -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="mobile-menu__num">0{i + 1}</span>
                  {l.label}
                </motion.a>
              ))}
            </nav>

            <motion.div
              className="mobile-menu__bottom"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <div className="mobile-menu__status">
                <span className="mobile-menu__status-dot" />
                Открыт к работе
              </div>
              <div className="mobile-menu__socials">
                <a href="https://github.com" target="_blank" rel="noreferrer" className="mobile-menu__social">
                  <GithubMenuIcon />
                </a>
                <a href="https://t.me" target="_blank" rel="noreferrer" className="mobile-menu__social">
                  <TelegramMenuIcon />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function GithubMenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  )
}

function TelegramMenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.820 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.800-.037-.024-.073-.05-.109-.077A.5.5 0 0 1 10.5 14.7c.226-.234.68-.686 1.125-1.13.5-.5.995-1 1.126-1.131.13-.131.079-.184-.055-.122a4.376 4.376 0 0 0-.208.135l-3.03 1.962c-.343.222-.694.33-1.03.321-.379-.01-.755-.143-1.046-.273-.314-.139-.482-.254-.482-.254l-1.47-.5s-.234-.09-.14-.254c.02-.036.074-.077.235-.162.87-.454 6.426-2.739 7.479-3.146.131-.051 2.244-.927 2.244-.927z"/>
    </svg>
  )
}
