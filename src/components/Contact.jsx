import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Send, MessageCircle, Mail, CheckCircle2, Loader2 } from 'lucide-react'

function GithubIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
    </svg>
  )
}
import './Contact.css'

const socials = [
  {
    icon: <TelegramIcon />,
    label: 'Telegram',
    value: '@your_username',
    href: 'https://t.me/your_username',
    color: '#4f8ef7',
  },
  {
    icon: <VKIcon />,
    label: 'ВКонтакте',
    value: 'vk.com/yourpage',
    href: 'https://vk.com/yourpage',
    color: '#7c5cff',
  },
  {
    icon: <Mail size={20} />,
    label: 'Email',
    value: 'your@email.com',
    href: 'mailto:your@email.com',
    color: '#22d3a5',
  },
  {
    icon: <GithubIcon size={20} />,
    label: 'GitHub',
    value: 'github.com/yourname',
    href: 'https://github.com/yourname',
    color: '#8b949e',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function Contact() {
  const [ref, inView] = useInView(0.1)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setStatus('loading')
    setTimeout(() => setStatus('done'), 1800)
  }

  return (
    <section id="contact" ref={ref} style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="contact__grid"
        >
          <div className="contact__left">
            <motion.div variants={itemVariants}>
              <p className="section-label">Контакты</p>
              <h2 className="section-title">Давайте работать вместе</h2>
            </motion.div>

            <motion.p variants={itemVariants} className="contact__desc">
              Открыт к стажировке, удалённой работе и интересным проектам.
              Пишите в любой удобный мессенджер — отвечу быстро.
            </motion.p>

            <motion.div variants={itemVariants} className="contact__socials">
              {socials.map(s => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="contact__social"
                  whileHover={{ x: 6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <div className="contact__social-icon" style={{ background: s.color + '18', border: `1px solid ${s.color}30`, color: s.color }}>
                    {s.icon}
                  </div>
                  <div>
                    <div className="contact__social-label">{s.label}</div>
                    <div className="contact__social-value">{s.value}</div>
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </div>

          <motion.div variants={itemVariants} className="contact__form-wrap">
            {status === 'done' ? (
              <motion.div
                className="contact__success"
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <CheckCircle2 size={52} color="#22d3a5" />
                <h3>Сообщение отправлено!</h3>
                <p>Я свяжусь с вами в ближайшее время.</p>
                <button className="btn btn-ghost" onClick={() => { setStatus('idle'); setForm({ name:'', email:'', message:'' }) }}>
                  Написать ещё
                </button>
              </motion.div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                <h3 className="contact__form-title">
                  <MessageCircle size={18} />
                  Написать сообщение
                </h3>

                <div className="contact__field">
                  <label>Ваше имя</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Иван Иванов"
                    required
                  />
                </div>

                <div className="contact__field">
                  <label>Email</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="ivan@company.ru"
                    required
                  />
                </div>

                <div className="contact__field">
                  <label>Сообщение</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Расскажите о вашем проекте или предложении..."
                    rows={5}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary contact__submit"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? (
                    <><Loader2 size={16} className="spin" /> Отправка...</>
                  ) : (
                    <><Send size={16} /> Отправить</>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function TelegramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.820 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.800-.037-.024-.073-.05-.109-.077A.5.5 0 0 1 10.5 14.7c.226-.234.68-.686 1.125-1.13.5-.5.995-1 1.126-1.131.13-.131.079-.184-.055-.122a4.376 4.376 0 0 0-.208.135l-3.03 1.962c-.343.222-.694.33-1.03.321-.379-.01-.755-.143-1.046-.273-.314-.139-.482-.254-.482-.254l-1.47-.5s-.234-.09-.14-.254c.02-.036.074-.077.235-.162.87-.454 6.426-2.739 7.479-3.146.131-.051 2.244-.927 2.244-.927z"/>
    </svg>
  )
}

function VKIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.408 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.864-.525-2.05-1.727-1.033-1-1.49-1.135-1.744-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4.03 8.57 4.03 8.096c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.677.863 2.49 2.303 4.675 2.896 4.675.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.204.169-.407.44-.407h2.744c.373 0 .508.203.508.643v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.27-1.422 2.168-3.608 2.168-3.608.12-.254.322-.491.763-.491h1.744c.525 0 .644.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .779.186.254.796.779 1.202 1.253.745.847 1.32 1.558 1.473 2.05.17.49-.085.744-.576.744z"/>
    </svg>
  )
}
