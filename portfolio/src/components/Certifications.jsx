import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiAward, FiX, FiZoomIn } from 'react-icons/fi'

const CERTIFICATIONS = [
  {
    title: 'DeployX: ML & MLOps Bootcamp and Hackathon',
    issuer: 'CSED Club, GLA University',
    date: 'Feb 2026',
    image: '/certificates/ml-mlops-bootcamp.png',
    accent: 'from-azure-glow to-violet-glow',
  },
  {
    title: 'Python',
    issuer: 'Kaggle — Certificate of Completion',
    date: 'Jun 2026',
    image: '/certificates/kaggle-python.png',
    accent: 'from-violet-glow to-cyan-glow',
  },
  {
    title: 'Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft Certified',
    date: 'May 2026',
    image: '/certificates/azure-fundamentals.png',
    accent: 'from-cyan-glow to-azure-glow',
  },
  {
    title: 'Intro to Programming',
    issuer: 'Kaggle — Certificate of Completion',
    date: 'May 2026',
    image: '/certificates/kaggle-intro-programming.png',
    accent: 'from-azure-glow via-violet-glow to-cyan-glow',
  },
]

function CertCard({ cert, index, onOpen }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, rotate: -1 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.09, duration: 0.55, ease: 'easeOut' }}
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-3xl"
    >
      <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${cert.accent} opacity-60 blur-[2px] transition-opacity duration-300 group-hover:opacity-100`} />
      <div className="relative m-[1.5px] flex flex-col overflow-hidden rounded-3xl bg-[#0b1024]/95 backdrop-blur-xl">
        <button
          onClick={() => onOpen(cert)}
          data-cursor-hover
          className="relative block aspect-[4/3] w-full overflow-hidden"
        >
          <img
            src={cert.image}
            alt={cert.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-void/0 opacity-0 transition-all duration-300 group-hover:bg-void/50 group-hover:opacity-100">
            <span className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs text-white backdrop-blur">
              <FiZoomIn /> View full certificate
            </span>
          </div>
        </button>

        <div className="flex flex-col gap-3 p-6">
          <div className="flex items-center justify-between">
            <span className={`flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br ${cert.accent} shadow-lg`}>
              <FiAward className="text-void" size={17} />
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase tracking-wide text-white/50">
              {cert.date}
            </span>
          </div>
          <div>
            <h3 className="font-display text-base font-semibold leading-snug text-white">{cert.title}</h3>
            <p className="mt-1 text-sm text-white/50">{cert.issuer}</p>
          </div>
          <div className={`h-[3px] w-14 rounded-full bg-gradient-to-r ${cert.accent}`} />
        </div>
      </div>
    </motion.div>
  )
}

export default function Certifications() {
  const [active, setActive] = useState(null)

  return (
    <section id="certifications" className="section-pad relative overflow-hidden bg-void">
      <div className="pointer-events-none absolute left-1/4 top-10 h-72 w-72 animate-blob bg-violet-glow/15 blur-[120px]" />
      <div className="pointer-events-none absolute right-1/4 bottom-10 h-72 w-72 animate-blob bg-cyan-glow/15 blur-[120px]" style={{ animationDelay: '3s' }} />

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="eyebrow">
          certifications
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl"
        >
          Proof of <span className="text-gradient">practice</span>
        </motion.h2>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, i) => (
            <CertCard key={cert.title} cert={cert} index={i} onOpen={setActive} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="glass relative max-h-[85vh] w-full max-w-3xl overflow-auto rounded-3xl p-3"
            >
              <button
                onClick={() => setActive(null)}
                data-cursor-hover
                aria-label="Close"
                className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <FiX />
              </button>
              <img src={active.image} alt={active.title} className="w-full rounded-2xl" />
              <div className="p-4">
                <h3 className="font-display text-lg font-semibold text-white">{active.title}</h3>
                <p className="text-sm text-white/50">{active.issuer} · {active.date}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
