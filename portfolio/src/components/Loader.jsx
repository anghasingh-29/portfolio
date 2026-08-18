import { motion, AnimatePresence } from 'framer-motion'

const NAME = 'ANGHA SINGH'

export default function Loader({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
        >
          <div className="flex gap-[2px] font-display text-2xl md:text-4xl tracking-[0.3em] text-white">
            {NAME.split('').map((ch, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 0.35 + i * 0.045, duration: 0.5, ease: 'easeOut' }}
                className={ch === ' ' ? 'w-3' : 'text-gradient'}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </motion.span>
            ))}
          </div>
          <motion.div
            className="mt-8 h-[2px] w-40 overflow-hidden rounded-full bg-white/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              className="h-full w-full bg-gradient-to-r from-azure-glow via-violet-glow to-cyan-glow"
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 1.6, ease: 'easeInOut' }}
            />
          </motion.div>
          <motion.p
            className="eyebrow mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            compiling portfolio.jsx
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
