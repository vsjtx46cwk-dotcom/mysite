import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { MapPin, Calendar, Zap, Target, Heart } from 'lucide-react'
import './About.css'

const facts = [
  { icon: <Calendar size={16} />, label: 'Возраст', value: '18 лет' },
  { icon: <MapPin size={16} />, label: 'Формат', value: 'Удалённо / Стажировка' },
  { icon: <Zap size={16} />, label: 'Статус', value: 'Открыт к предложениям' },
  { icon: <Target size={16} />, label: 'Уровень', value: 'Junior+' },
]

const qualities = [
  { emoji: '🚀', text: 'Быстро обучаюсь' },
  { emoji: '🔍', text: 'Внимателен к деталям' },
  { emoji: '💬', text: 'Хорошо в команде' },
  { emoji: '📐', text: 'Чистый код' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function About() {
  const [ref, inView] = useInView(0.15)

  return (
    <section id="about" ref={ref}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="about__grid"
        >
          <div className="about__left">
            <motion.div variants={itemVariants}>
              <p className="section-label">О себе</p>
              <h2 className="section-title">Кто я такой?</h2>
            </motion.div>

            <motion.p variants={itemVariants} className="about__text">
              Я молодой frontend-разработчик из России, которому 18 лет.
              Начал свой путь в веб-разработке с HTML и CSS, постепенно
              двигаясь к React и современным инструментам.
            </motion.p>

            <motion.p variants={itemVariants} className="about__text">
              Практический опыт создания сайтов, работы с CMS WordPress
              и Elementor помогает мне понимать весь цикл разработки веб-проектов —
              от макета в Figma до готового сайта в браузере.
            </motion.p>

            <motion.p variants={itemVariants} className="about__text">
              Помимо web, активно разрабатываю Telegram, ВКонтакте и MAX
              чат-боты на TypeScript — это расширяет моё понимание серверной
              логики и API.
            </motion.p>

            <motion.div variants={itemVariants} className="about__qualities">
              {qualities.map(q => (
                <span key={q.text} className="about__quality">
                  <span>{q.emoji}</span> {q.text}
                </span>
              ))}
            </motion.div>
          </div>

          <div className="about__right">
            <motion.div variants={itemVariants} className="about__avatar-wrap">
              <div className="about__avatar">
                <div className="about__avatar-inner">
                  <img src="/avatar.jpg" alt="Иван" className="about__avatar-photo" />
                  <div className="about__avatar-ring" />
                </div>
              </div>
              <div className="about__avatar-badge">
                <Heart size={14} fill="currentColor" />
                <span>Frontend Dev</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="about__facts">
              {facts.map(f => (
                <div key={f.label} className="about__fact">
                  <div className="about__fact-icon">{f.icon}</div>
                  <div>
                    <div className="about__fact-label">{f.label}</div>
                    <div className="about__fact-value">{f.value}</div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
