import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi'
import NeuralField from './NeuralField.jsx'

const ROLES = [
  'AI & ML Enthusiast',
  'C++ Programmer',
  'Python Developer',
  'Frontend Learner',
  'Future Software Engineer',
  'Lifelong Learner',
]

function useTypewriter(words, { typeSpeed = 65, deleteSpeed = 35, pause = 1400 } = {}) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[index % words.length]
    let timeout

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setIndex((i) => i + 1)
    } else {
      timeout = setTimeout(() => {
        setText((t) => (deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)))
      }, deleting ? deleteSpeed : typeSpeed)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause])

  return text
}

const SOCIALS = [
  { icon: FiGithub, href: 'https://github.com/', label: 'GitHub' },
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/angha-singh-581729385', label: 'LinkedIn' },
  { icon: FiMail, href: 'mailto:singhngha2@gmail.com', label: 'Email' },
]

export default function Hero() {
  const typed = useTypewriter(ROLES)

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-void">
      <div className="absolute inset-0 bg-aurora" />
      <div className="absolute inset-0 bg-grid-static" />
      <NeuralField />

      {/* floating blurred blobs */}
      <div className="pointer-events-none absolute -top-32 -left-20 h-96 w-96 animate-blob bg-azure-glow/20 blur-[110px]" />
      <div className="pointer-events-none absolute top-1/3 -right-16 h-80 w-80 animate-blob bg-violet-glow/20 blur-[110px]" style={{ animationDelay: '2s' }} />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 animate-blob bg-cyan-glow/15 blur-[110px]" style={{ animationDelay: '4s' }} />

      {/* floating geometric shapes */}
      <motion.div
        className="pointer-events-none absolute left-[8%] top-[22%] h-14 w-14 rounded-2xl border border-azure-glow/30"
        animate={{ y: [0, -20, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute right-[10%] top-[18%] h-10 w-10 rounded-full border border-violet-glow/30"
        animate={{ y: [0, 22, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-[18%] right-[16%] h-8 w-8 rotate-45 border border-cyan-glow/30"
        animate={{ y: [0, -14, 0], rotate: [45, 60, 45] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 px-6 pt-24 md:grid-cols-[1.15fr_0.85fr]">
        <div>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0, duration: 0.6 }}
          className="eyebrow mb-5"
        >
          welcome to my portfolio
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.05, duration: 0.6, ease: 'easeOut' }}
          className="relative mb-6 h-24 w-24 md:hidden"
        >
          <div className="absolute -inset-1.5 animate-pulse-glow rounded-full bg-gradient-to-br from-azure-glow via-violet-glow to-cyan-glow blur-md" />
          <img
            src="/images/profile.jpg"
            alt="Angha Singh"
            className="relative h-24 w-24 rounded-full border-2 border-white/20 object-cover object-top"
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, duration: 0.7, ease: 'easeOut' }}
          className="font-display text-5xl font-semibold leading-[1.05] text-white sm:text-6xl md:text-7xl"
        >
          Angha <span className="text-gradient">Singh</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.25, duration: 0.7, ease: 'easeOut' }}
          className="mt-4 font-display text-lg text-white/70 sm:text-xl"
        >
          B.Tech Computer Science (AI &amp; ML) Student
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 0.6 }}
          className="mt-3 flex h-8 items-center font-mono text-base text-azure-glow sm:text-lg"
        >
          <span>{typed}</span>
          <span className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-azure-glow" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.55, duration: 0.7 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/60"
        >
          I'm a second-year Computer Science (AI &amp; ML) student at GLA University who enjoys
          solving problems through code and building modern web applications. I'm continuously
          learning new technologies and working toward becoming a skilled software engineer.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.7, duration: 0.7 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            data-cursor-hover
            className="glow-ring rounded-full bg-gradient-to-r from-azure-glow via-violet-glow to-cyan-glow px-6 py-3 text-sm font-medium text-void transition-transform hover:scale-[1.03]"
          >
            Explore My Work
          </a>
          <a
            href="/resume.pdf"
            download
            data-cursor-hover
            className="glass glass-hover rounded-full px-6 py-3 text-sm font-medium text-white"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            data-cursor-hover
            className="rounded-full px-6 py-3 text-sm font-medium text-white/70 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white"
          >
            Contact Me
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.9, duration: 0.6 }}
          className="mt-12 flex items-center gap-4"
        >
          {SOCIALS.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              data-cursor-hover
              aria-label={label}
              className="glass glass-hover flex h-11 w-11 items-center justify-center rounded-full text-white/80 hover:text-white"
            >
              <Icon size={17} />
            </a>
          ))}
        </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 2.15, duration: 0.8, ease: 'easeOut' }}
          className="relative mx-auto hidden w-full max-w-sm md:block"
        >
          <div className="absolute -inset-6 -z-10 animate-pulse-glow rounded-[2.5rem] bg-gradient-to-br from-azure-glow/25 via-violet-glow/20 to-cyan-glow/25 blur-2xl" />
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="glass relative overflow-hidden rounded-[2.25rem] p-2"
          >
            <div className="relative overflow-hidden rounded-[1.85rem]">
              <img
                src="/images/profile.jpg"
                alt="Angha Singh"
                className="aspect-[3/4] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/50 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-0 rounded-[1.85rem] ring-1 ring-inset ring-white/10" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 2.8, duration: 0.6 }}
            className="glass absolute -left-6 bottom-8 flex items-center gap-2 rounded-2xl px-4 py-3 text-xs shadow-xl"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-glow" />
            <span className="text-white/75">Open to opportunities</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 3.0, duration: 0.6 }}
            className="glass absolute -right-5 top-8 rounded-2xl px-4 py-2.5 text-xs shadow-xl"
          >
            <span className="font-display font-semibold text-gradient">8.4</span>
            <span className="ml-1 text-white/55">CGPA</span>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        data-cursor-hover
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 3.1, duration: 0.6 }, y: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' } }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/50"
      >
        <span className="eyebrow">scroll</span>
        <FiArrowDown />
      </motion.a>
    </section>
  )
}
