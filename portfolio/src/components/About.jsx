import { motion } from 'framer-motion'

const STATS = [
  { value: '8.4', label: 'CGPA' },
  { value: '3+', label: 'Languages Known' },
  { value: '8+', label: 'Technologies' },
  { value: 'Multiple', label: 'Certifications' },
  { value: '∞', label: 'Always Learning' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.6, ease: 'easeOut' } }),
}

export default function About() {
  return (
    <section id="about" className="section-pad relative bg-void">
      <div className="mx-auto max-w-6xl px-6">
        <motion.p
          variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }}
          className="eyebrow"
        >
          about me
        </motion.p>

        <div className="mt-6 grid gap-12 md:grid-cols-2 md:items-center">
          <motion.div
            variants={fadeUp} custom={1} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <img
                src="/images/profile.jpg"
                alt="Angha Singh"
                className="h-11 w-11 rounded-full border border-white/15 object-cover object-top"
              />
              <span className="text-sm text-white/50">Angha Singh · GLA University</span>
            </div>
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
              Turning ideas into <span className="text-gradient">working code</span>.
            </h2>
            <p className="mt-6 text-white/65 leading-relaxed">
              Hi, I'm Angha Singh, a second-year B.Tech Computer Science student specializing in
              Artificial Intelligence and Machine Learning at GLA University, Mathura.
            </p>
            <p className="mt-4 text-white/65 leading-relaxed">
              I enjoy coding because it allows me to turn ideas into reality while continuously
              challenging my problem-solving skills. I'm currently strengthening my foundations in
              software development, web technologies, and programming while exploring AI and modern
              development tools.
            </p>
            <p className="mt-4 text-white/65 leading-relaxed">
              My long-term goal is to become a successful software engineer who creates impactful
              technology while achieving personal and professional growth.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp} custom={2} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}
            className="relative"
          >
            <div className="glass relative overflow-hidden rounded-3xl p-8">
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-violet-glow/20 blur-3xl" />
              <div className="grid grid-cols-2 gap-6">
                {STATS.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5, ease: 'easeOut' }}
                    className={`rounded-2xl border border-white/10 bg-white/[0.03] p-5 ${i === 4 ? 'col-span-2' : ''}`}
                  >
                    <div className="font-display text-3xl font-semibold text-gradient">{s.value}</div>
                    <div className="mt-1 text-xs uppercase tracking-wide text-white/50">{s.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
