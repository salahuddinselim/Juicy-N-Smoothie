import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export default function HeroSection({ data }) {
  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 overflow-hidden">
        <motion.div animate={{ scale: [1, 1.2, 1], rotate: [0, 180, 360] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-primary/30 to-accent/20 blur-3xl" />
        <motion.div animate={{ scale: [1, 1.3, 1], rotate: [0, -180, -360] }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/2 -left-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-secondary/20 to-primary/20 blur-3xl" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto hero-content">
        <motion.div initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", duration: 1.5 }} className="mb-6">
          <span className="text-8xl md:text-9xl filter drop-shadow-2xl">🍹</span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }}
          className="font-heading text-4xl md:text-7xl lg:text-8xl font-bold mb-4">
          <span className="text-primary">Juicy</span>{' '}
          <span className="text-secondary dark:text-white">n</span>{' '}
          <span className="text-accent">Smoothie</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }}
          className="text-xl md:text-2xl lg:text-3xl text-gray-600 dark:text-gray-300 mb-4 font-medium">
          Fresh Taste. <span className="text-primary">Smooth</span> Experience.
        </motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
          className="text-base text-gray-500 dark:text-gray-400 mb-8">{data.restaurant.subtitle}</motion.p>
        <motion.button
          onClick={() => { const el = document.getElementById('menu'); if (el) el.scrollIntoView({ behavior: 'smooth' }) }}
          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.9, type: "spring" }}
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          aria-label="View our menu"
          className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-primary-dark text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:shadow-primary/30 transition-all cursor-pointer">
          <span>View Menu</span>
          <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ChevronDown className="w-5 h-5" />
          </motion.span>
        </motion.button>
      </div>

      <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 rounded-full border-2 border-gray-400 flex justify-center pt-2">
          <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-1.5 h-3 bg-primary rounded-full" />
        </div>
      </motion.div>
    </section>
  )
}
