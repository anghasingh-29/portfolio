import { motion } from 'framer-motion'

export default function Quote() {
  return (
    <section className="section-pad relative bg-void">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-6 block font-display text-6xl text-transparent [-webkit-text-stroke:1px_rgba(96,165,250,0.6)] drop-shadow-[0_0_18px_rgba(96,165,250,0.35)]"
        >
          "
        </motion.span>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-display text-2xl leading-relaxed text-white sm:text-3xl"
        >
          Every expert was once a beginner. Every line of code brings me closer to becoming the
          developer I aspire to be.
        </motion.p>
      </div>
    </section>
  )
}
