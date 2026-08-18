import { motion } from 'framer-motion'
import { FiBookOpen } from 'react-icons/fi'

export default function Education() {
  return (
    <section id="education" className="section-pad relative bg-void">
      <div className="mx-auto max-w-4xl px-6">
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="eyebrow">
          education
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl"
        >
          Where it's <span className="text-gradient">building</span>
        </motion.h2>

        <div className="relative mt-14 pl-10">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ transformOrigin: 'top' }}
            className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-azure-glow via-violet-glow to-cyan-glow"
          />

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative"
          >
            <span className="absolute -left-[42px] top-1 flex h-6 w-6 items-center justify-center rounded-full bg-void ring-2 ring-azure-glow">
              <FiBookOpen size={12} className="text-azure-glow" />
            </span>

            <div className="glass glass-hover rounded-2xl p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-white">GLA University, Mathura</h3>
                <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/60">Second Year</span>
              </div>
              <p className="mt-2 text-white/60">Bachelor of Technology</p>
              <p className="text-white/60">Computer Science Engineering (Artificial Intelligence &amp; Machine Learning)</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="h-2 flex-1 max-w-[220px] overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '84%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                    className="h-full rounded-full bg-gradient-to-r from-azure-glow to-cyan-glow"
                  />
                </div>
                <span className="font-mono text-sm text-cyan-glow">CGPA 8.4</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
