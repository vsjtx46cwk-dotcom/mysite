import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Bot, Globe, Code2, Smartphone } from 'lucide-react'
import './Projects.css'

function GithubSvg({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  )
}
const GithubIcon = GithubSvg

const projects = [
  {
    id: 1,
    title: 'Telegram Bot Platform',
    desc: 'Многофункциональный Telegram-бот на TypeScript с поддержкой меню, inline-кнопок, webhook и интеграцией с API.',
    tags: ['TypeScript', 'Node.js', 'Telegraf', 'REST API'],
    icon: <Bot size={22} />,
    color: '#4f8ef7',
    status: 'production',
    type: 'bot',
  },
  {
    id: 2,
    title: 'Landing Page (Figma → Code)',
    desc: 'Пиксельно точная вёрстка лендинга по макету из Figma. Адаптивный дизайн, CSS-анимации, оптимизация под SEO.',
    tags: ['HTML5', 'CSS3', 'Sass', 'BEM'],
    icon: <Globe size={22} />,
    color: '#22d3a5',
    status: 'completed',
    type: 'web',
  },
  {
    id: 3,
    title: 'WordPress Site',
    desc: 'Разработка сайта на WordPress с кастомной темой через Elementor Pro. Настройка SEO, Яндекс.Метрика, адаптив.',
    tags: ['WordPress', 'Elementor', 'CSS', 'SEO'],
    icon: <Code2 size={22} />,
    color: '#7c5cff',
    status: 'completed',
    type: 'cms',
  },
  {
    id: 4,
    title: 'VK / MAX Bot',
    desc: 'Чат-бот для ВКонтакте и платформы MAX с системой команд, работой с базой данных и уведомлениями.',
    tags: ['TypeScript', 'VK API', 'PostgreSQL'],
    icon: <Bot size={22} />,
    color: '#f59e0b',
    status: 'in-dev',
    type: 'bot',
  },
  {
    id: 5,
    title: 'React Portfolio',
    desc: 'Этот сайт-визитка — разработан на React + Framer Motion. Тёмная/светлая тема, анимации, адаптивный дизайн.',
    tags: ['React', 'Framer Motion', 'CSS', 'Vite'],
    icon: <Smartphone size={22} />,
    color: '#ec4899',
    status: 'production',
    type: 'web',
  },
  {
    id: 6,
    title: 'GitHub Projects',
    desc: 'Больше проектов и примеров кода доступны на GitHub. Скоро добавлю реальные репозитории с демо.',
    tags: ['GitHub', 'Open Source'],
    icon: <GithubSvg size={22} />,
    color: '#8b949e',
    status: 'soon',
    type: 'github',
    isPlaceholder: true,
  },
]

const statusMap = {
  production: { label: 'В продакшне', color: '#22d3a5' },
  completed: { label: 'Завершён', color: '#4f8ef7' },
  'in-dev': { label: 'В разработке', color: '#f59e0b' },
  soon: { label: 'Скоро', color: '#8b949e' },
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
}

export default function Projects() {
  const [ref, inView] = useInView(0.08)

  return (
    <section id="projects" ref={ref}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="projects__header">
            <p className="section-label">Проекты</p>
            <h2 className="section-title">Мои работы</h2>
            <p className="section-subtitle">
              Коммерческие и учебные проекты, которые я реализовал. Скоро добавлю
              примеры из GitHub с живыми демо.
            </p>
          </motion.div>

          <div className="projects__grid">
            {projects.map(p => (
              <motion.article
                key={p.id}
                variants={itemVariants}
                className={`project-card ${p.isPlaceholder ? 'project-card--placeholder' : ''}`}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              >
                <div className="project-card__top">
                  <div className="project-card__icon" style={{ background: p.color + '18', border: `1px solid ${p.color}30`, color: p.color }}>
                    {p.icon}
                  </div>
                  <div className="project-card__status" style={{ color: statusMap[p.status].color, background: statusMap[p.status].color + '18' }}>
                    <span className="project-card__status-dot" style={{ background: statusMap[p.status].color }} />
                    {statusMap[p.status].label}
                  </div>
                </div>

                <h3 className="project-card__title">{p.title}</h3>
                <p className="project-card__desc">{p.desc}</p>

                <div className="project-card__tags">
                  {p.tags.map(t => (
                    <span key={t} className="project-card__tag">{t}</span>
                  ))}
                </div>

                {!p.isPlaceholder && (
                  <div className="project-card__links">
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="project-card__link">
                      <GithubIcon size={14} />
                      GitHub
                    </a>
                  </div>
                )}

                {p.isPlaceholder && (
                  <a href="https://github.com" target="_blank" rel="noreferrer" className="btn btn-ghost project-card__github-btn">
                    <GithubIcon size={16} />
                    Открыть GitHub
                  </a>
                )}

                <div className="project-card__glow" style={{ background: `radial-gradient(circle at 50% 100%, ${p.color}10 0%, transparent 70%)` }} />
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
