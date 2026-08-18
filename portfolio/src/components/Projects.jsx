import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

const PLACEHOLDER_PROJECTS = [
  { tags: ['React', 'AI/ML'] },
  { tags: ['Python', 'Data'] },
  { tags: ['JavaScript', 'Web'] },
]

function ProjectCard({ tags, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: 'easeOut' }}
      whileHover={{ y: -10, rotateX: 2 }}
      data-cursor-hover
      className="glass group relative flex flex-col overflow-hidden rounded-3xl"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br from-azure-glow/15 via-violet-glow/15 to-cyan-glow/10">
        <div className="absolute inset-0 bg-grid-static opacity-40" />
        <span className="font-display text-sm tracking-widest text-white/40">PROJECT PREVIEW</span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-lg font-semibold text-white">Exciting project coming soon</h3>
        <p className="mt-2 text-sm text-white/55">
          This slot is reserved for a real build — swap in a title, description, and links whenever it's ready.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((t) => (
            <span key={t} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <button className="glass glass-hover flex flex-1 items-center justify-center gap-2 rounded-full py-2.5 text-sm text-white/70">
            <FiGithub size={15} /> GitHub
          </button>
          <button className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-azure-glow to-violet-glow py-2.5 text-sm font-medium text-void">
            <FiExternalLink size={15} /> Live Demo
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section-pad relative bg-navy">
      <div className="mx-auto max-w-6xl px-6">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="eyebrow">
          projects
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl"
        >
          What I'm <span className="text-gradient">building next</span>
        </motion.h2>
        <p className="mt-3 max-w-xl text-white/55">
          Real projects will land here as I ship them — for now, here's the space they'll take.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {PLACEHOLDER_PROJECTS.map((p, i) => (
            <ProjectCard key={i} tags={p.tags} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
