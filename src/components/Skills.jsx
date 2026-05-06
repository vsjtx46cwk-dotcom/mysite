import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import './Skills.css'

const categories = [
  {
    label: 'Frontend',
    color: '#4f8ef7',
    skills: [
      { name: 'HTML5 / CSS3', level: 90 },
      { name: 'Sass / SCSS', level: 80 },
      { name: 'JavaScript (ES6+)', level: 65 },
      { name: 'React', level: 50 },
      { name: 'Адаптивная вёрстка', level: 88 },
    ],
  },
  {
    label: 'Инструменты',
    color: '#7c5cff',
    skills: [
      { name: 'Git / GitHub', level: 72 },
      { name: 'Figma', level: 75 },
      { name: 'WordPress / Elementor', level: 85 },
      { name: 'Vite / npm', level: 60 },
      { name: 'Photoshop', level: 55 },
    ],
  },
  {
    label: 'Backend & Другое',
    color: '#22d3a5',
    skills: [
      { name: 'TypeScript (боты)', level: 65 },
      { name: 'Python (базово)', level: 45 },
      { name: 'PostgreSQL (базово)', level: 40 },
      { name: 'SEO / Яндекс.Метрика', level: 68 },
      { name: 'REST API / JSON', level: 60 },
    ],
  },
]

const techIcons = [
  { name: 'HTML5', bg: '#e34f2620', color: '#e34f26', char: 'H' },
  { name: 'CSS3', bg: '#264de420', color: '#264de4', char: 'C' },
  { name: 'Sass', bg: '#cc6699' + '20', color: '#cc6699', char: 'S' },
  { name: 'JS', bg: '#f7df1e20', color: '#c4a800', char: 'JS' },
  { name: 'React', bg: '#61dafb20', color: '#61dafb', char: 'R' },
  { name: 'TS', bg: '#3178c620', color: '#3178c6', char: 'TS' },
  { name: 'Git', bg: '#f0503220', color: '#f05032', char: 'G' },
  { name: 'Figma', bg: '#a259ff20', color: '#a259ff', char: 'F' },
  { name: 'WP', bg: '#21759b20', color: '#21759b', char: 'WP' },
  { name: 'Python', bg: '#3776ab20', color: '#3776ab', char: 'Py' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

function SkillBar({ name, level, color, delay }) {
  const [ref, inView] = useInView(0.1)
  return (
    <div className="skill-bar" ref={ref}>
      <div className="skill-bar__header">
        <span className="skill-bar__name">{name}</span>
        <span className="skill-bar__pct" style={{ color }}>{level}%</span>
      </div>
      <div className="skill-bar__track">
        <motion.div
          className="skill-bar__fill"
          style={{ background: `linear-gradient(90deg, ${color}bb, ${color})` }}
          initial={{ width: 0 }}
          animate={{ width: inView ? `${level}%` : 0 }}
          transition={{ duration: 1.1, delay: delay * 0.1, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const [ref, inView] = useInView(0.1)

  return (
    <section id="skills" ref={ref} style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div variants={itemVariants} className="skills__header">
            <p className="section-label">Навыки</p>
            <h2 className="section-title">Мой стек технологий</h2>
            <p className="section-subtitle">
              Активно развиваюсь и изучаю новые инструменты каждый день.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="skills__icons">
            {techIcons.map(t => (
              <motion.div
                key={t.name}
                className="tech-icon"
                style={{ background: t.bg, border: `1px solid ${t.color}30` }}
                whileHover={{ scale: 1.12, y: -4 }}
                transition={{ type: 'spring', stiffness: 300 }}
                title={t.name}
              >
                <span style={{ color: t.color, fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 13 }}>
                  {t.char}
                </span>
                <span className="tech-icon__label">{t.name}</span>
              </motion.div>
            ))}
          </motion.div>

          <div className="skills__grid">
            {categories.map((cat, ci) => (
              <motion.div
                key={cat.label}
                variants={itemVariants}
                className="skills__card"
              >
                <div className="skills__card-header">
                  <span className="skills__card-dot" style={{ background: cat.color }} />
                  <h3 className="skills__card-title">{cat.label}</h3>
                </div>
                <div className="skills__bars">
                  {cat.skills.map((s, si) => (
                    <SkillBar
                      key={s.name}
                      name={s.name}
                      level={s.level}
                      color={cat.color}
                      delay={ci * 5 + si}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
