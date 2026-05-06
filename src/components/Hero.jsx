import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Send, Sparkles } from 'lucide-react'
import './Hero.css'

const ROLES = [
  'Frontend Developer',
  'React Developer',
  'UI/UX Enthusiast',
  'Bot Developer',
]

function useTypewriter(words, speed = 80, pause = 1800) {
  const [display, setDisplay] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[wordIdx]
    let timeout

    if (!deleting && charIdx < word.length) {
      timeout = setTimeout(() => setCharIdx(c => c + 1), speed)
    } else if (!deleting && charIdx === word.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), speed / 2)
    } else if (deleting && charIdx === 0) {
      setDeleting(false)
      setWordIdx(i => (i + 1) % words.length)
    }

    setDisplay(word.slice(0, charIdx))
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, wordIdx, words, speed, pause])

  return display
}

const floatingTags = [
  { label: 'React', x: '8%', y: '22%', delay: 0 },
  { label: 'TypeScript', x: '82%', y: '16%', delay: 0.3 },
  { label: 'CSS / Sass', x: '5%', y: '70%', delay: 0.6 },
  { label: 'Git', x: '80%', y: '68%', delay: 0.9 },
  { label: 'Figma', x: '70%', y: '40%', delay: 0.4 },
  { label: 'WordPress', x: '14%', y: '44%', delay: 0.7 },
]

export default function Hero() {
  const role = useTypewriter(ROLES)
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId
    const particles = []
    const W = canvas.width = canvas.offsetWidth
    const H = canvas.height = canvas.offsetHeight

    for (let i = 0; i < 55; i++) {
      particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        o: Math.random() * 0.5 + 0.15,
      })
    }

    function draw() {
      ctx.clearRect(0, 0, W, H)
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(79,142,247,${p.o})`
        ctx.fill()
      })

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 110) {
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.strokeStyle = `rgba(79,142,247,${0.07 * (1 - dist / 110)})`
            ctx.lineWidth = 0.6
            ctx.stroke()
          }
        }
      }

      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(animId)
  }, [])

  return (
    <section className="hero" id="home">
      <canvas className="hero__canvas" ref={canvasRef} />

      <div className="hero__glow hero__glow--1" />
      <div className="hero__glow hero__glow--2" />

      {floatingTags.map((t, i) => (
        <motion.div
          key={t.label}
          className="hero__tag"
          style={{ left: t.x, top: t.y }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
          transition={{
            opacity: { delay: 1.2 + t.delay, duration: 0.5 },
            scale: { delay: 1.2 + t.delay, duration: 0.5 },
            y: { delay: 1.2 + t.delay, duration: 3.5 + i * 0.4, repeat: Infinity, ease: 'easeInOut' }
          }}
        >
          {t.label}
        </motion.div>
      ))}

      <div className="container hero__content">
        <motion.div
          className="hero__badge"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <Sparkles size={13} />
          <span>Открыт к стажировке и удалённой работе</span>
        </motion.div>

        <motion.h1
          className="hero__name"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          Привет, я <span className="hero__name-accent">Иван</span>
        </motion.h1>

        <motion.div
          className="hero__role-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
        >
          <span className="hero__role">{role}</span>
          <span className="cursor" />
        </motion.div>

        <motion.p
          className="hero__desc"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
        >
          18-летний frontend-разработчик. Верстаю адаптивные интерфейсы,
          разрабатываю чат-боты и постоянно прокачиваю навыки.
          Ищу команду, где смогу расти и делать крутые продукты.
        </motion.p>

        <motion.div
          className="hero__cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.7 }}
        >
          <a href="#projects" className="btn btn-primary">
            Посмотреть работы
            <ArrowDown size={16} />
          </a>
          <a href="#contact" className="btn btn-ghost">
            Написать мне
            <Send size={15} />
          </a>
        </motion.div>

        <motion.div
          className="hero__social"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hero__social-link">
            <GithubIcon size={18} />
            GitHub
          </a>
          <span className="hero__social-sep" />
          <a href="https://t.me" target="_blank" rel="noreferrer" className="hero__social-link">
            <TelegramIcon />
            Telegram
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
      >
        <ArrowDown size={18} />
      </motion.a>
    </section>
  )
}

function GithubIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  )
}

function TelegramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.820 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.800-.037-.024-.073-.05-.109-.077A.5.5 0 0 1 10.5 14.7c.226-.234.68-.686 1.125-1.13.5-.5.995-1 1.126-1.131.13-.131.079-.184-.055-.122a4.376 4.376 0 0 0-.208.135l-3.03 1.962c-.343.222-.694.33-1.03.321-.379-.01-.755-.143-1.046-.273-.314-.139-.482-.254-.482-.254l-1.47-.5c-.008-.002-.028-.01-.048-.02a.22.22 0 0 1-.14-.195c0-.138.137-.2.137-.2s5.56-2.264 7.48-3.048c.516-.212 2.244-.927 2.244-.927z"/>
    </svg>
  )
}
