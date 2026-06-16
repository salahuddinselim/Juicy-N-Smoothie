import { motion } from 'framer-motion'

export default function SpecialOffer({ offer }) {
  return (
    <section id="offer" className="py-16 px-4 relative overflow-hidden">
      <div className="absolute inset-0 animated-gradient" />
      <div className="absolute inset-0 bg-black/30" />
      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-8">
          <motion.span animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 2, repeat: Infinity }}
            className="inline-block px-6 py-2 bg-white text-primary font-bold rounded-full text-sm mb-4">
            🔥 {offer.badge}
          </motion.span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white">{offer.title}</h2>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
          className="glass rounded-3xl p-8 md:p-12 text-center">
          <div className="text-6xl md:text-7xl mb-6" aria-hidden="true">{offer.emoji}</div>
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-white mb-4">{offer.deal}</h3>
          <p className="text-white/80 text-lg mb-6">{offer.description}</p>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary font-bold rounded-full shadow-lg hover:shadow-xl transition-all cursor-pointer">
            <span aria-hidden="true">🔥</span>
            <span>{offer.buttonText}</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
