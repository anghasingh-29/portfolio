import { useRef } from 'react'
import { motion } from 'framer-motion'
import {
  SiCplusplus, SiPython, SiJavascript, SiHtml5, SiCss,
  SiMysql, SiGit, SiGithub,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

const GROUPS = [
  {
    title: 'Programming',
    items: [
      { name: 'C++', icon: SiCplusplus, color: '#60a5fa' },
      { name: 'Python', icon: SiPython, color: '#5eead4' },
      { name: 'JavaScript', icon: SiJavascript, color: '#facc15' },
    ],
  },
  {
    title: 'Frontend',
    items: [
      { name: 'HTML', icon: SiHtml5, color: '#f97362' },
      { name: 'CSS', icon: SiCss, color: '#60a5fa' },
    ],
  },
  {
    title: 'Database',
    items: [{ name: 'MySQL', icon: SiMysql, color: '#a78bfa' }],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git', icon: SiGit, color: '#f97362' },
      { name: 'GitHub', icon: SiGithub, color: '#e6e9f5' },
      { name: 'VS Code', icon: VscVscode, color: '#60a5fa' },
    ],
  },
]

function SkillCard({ item, index }) {
  const ref = useRef(null)

  const handleMove = (e) => {
    const card = ref.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const rx = ((y - rect.height / 2) / rect.height) * -10
    const ry = ((x - rect.width / 2) / rect.width) * 10
    card.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`
    card.style.setProperty('--mx', `${x}px`)
    card.style.setProperty('--my', `${y}px`)
  }
  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = 'perspective(600px) rotateX(0) rotateY(0)'
  }

  const Icon = item.icon
  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: 'easeOut' }}
      data-cursor-hover
      className="glass group relative flex flex-col items-center gap-3 overflow-hidden rounded-2xl px-6 py-8 transition-transform duration-200 ease-out"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(160px circle at var(--mx,50%) var(--my,50%), ${item.color}22, transparent 70%)`,
        }}
      />
      <Icon size={30} style={{ color: item.color }} className="drop-shadow-[0_0_10px_rgba(96,165,250,0.35)]" />
      <span className="text-sm font-medium text-white/85">{item.name}</span>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative bg-navy">
      <div className="absolute inset-0 bg-grid-static opacity-60" />
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="eyebrow">
          skills
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl"
        >
          Tools I build <span className="text-gradient">with</span>
        </motion.h2>

        <div className="mt-12 space-y-10">
          {GROUPS.map((group) => (
            <div key={group.title}>
              <p className="mb-4 text-sm uppercase tracking-wide text-white/45">{group.title}</p>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                {group.items.map((item, i) => (
                  <SkillCard key={item.name} item={item} index={i} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
