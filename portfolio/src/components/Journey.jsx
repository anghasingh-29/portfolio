import { motion } from 'framer-motion'

const STEPS = [
  'Started Learning Coding',
  'C++',
  'Python',
  'Web Development',
  'JavaScript',
  'AI & ML',
  'Future Software Engineer',
]

export default function Journey() {
  return (
    <section id="journey" className="section-pad relative overflow-hidden bg-navy">
      <div className="absolute inset-0 bg-aurora opacity-60" />
      <div className="relative mx-auto max-w-3xl px-6">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="eyebrow text-center">
          my journey
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-3 text-center font-display text-3xl font-semibold text-white sm:text-4xl"
        >
          The <span className="text-gradient">roadmap</span> so far
        </motion.h2>

        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 bottom-0 hidden w-[2px] -translate-x-1/2 bg-white/10 sm:block" />
          <div className="flex flex-col items-center gap-3">
            {STEPS.map((step, i) => (
              <div key={step} className="flex w-full flex-col items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.7, y: 16 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  data-cursor-hover
                  className={`glass glass-hover relative z-10 rounded-2xl px-6 py-3 text-sm font-medium ${
                    i === STEPS.length - 1 ? 'bg-gradient-to-r from-azure-glow to-violet-glow text-void' : 'text-white/85'
                  }`}
                >
                  {step}
                </motion.div>
                {i < STEPS.length - 1 && (
                  <motion.div
                    initial={{ scaleY: 0, opacity: 0 }}
                    whileInView={{ scaleY: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    style={{ transformOrigin: 'top' }}
                    className="my-1 h-6 w-[2px] bg-gradient-to-b from-azure-glow/60 to-violet-glow/60 sm:h-8"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
