import { motion } from 'framer-motion'
import { Code2, Heart } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__logo">
          <div className="footer__logo-icon">
            <Code2 size={16} />
          </div>
          <span className="footer__logo-text">Иван<span className="footer__dot">.</span>dev</span>
        </div>

        <p className="footer__copy">
          © {new Date().getFullYear()} — Сделано с
          <Heart size={13} fill="currentColor" className="footer__heart" />
          на React
        </p>

        <nav className="footer__links">
          {['#about', '#skills', '#projects', '#contact'].map((href, i) => (
            <a key={href} href={href} className="footer__link">
              {['О себе', 'Навыки', 'Проекты', 'Контакты'][i]}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}
