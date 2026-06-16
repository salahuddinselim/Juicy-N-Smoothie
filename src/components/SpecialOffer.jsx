import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, ChevronUp } from 'lucide-react'

export default function SpecialOffer({ offers }) {
  const enabled = offers?.filter(o => o.enabled) || []
  const [expanded, setExpanded] = useState(true)

  if (enabled.length === 0) return null

  return (
    <section id="offer" className="py-16 px-4 relative overflow-hidden">
      <div className="absolute inset-0 animated-gradient" />
      <div className="absolute inset-0 bg-black/30" />
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="flex items-center justify-between mb-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="font-heading text-2xl md:text-3xl font-bold text-white"
          >
            🔥 Today's Offers
          </motion.h2>
          <button onClick={() => setExpanded(!expanded)}
            aria-label={expanded ? 'Minimize offers' : 'Show offers'}
            className="flex items-center gap-1.5 px-4 py-2 bg-white/15 text-white rounded-full text-sm font-bold hover:bg-white/25 transition-all cursor-pointer"
          >
            {expanded ? 'Minimize' : 'Show'} <span>{expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}</span>
          </button>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-6 overflow-hidden"
            >
              {enabled.map((offer, i) => (
                <motion.div
                  key={offer.id}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-3xl p-6 md:p-8 text-center md:text-left md:flex md:items-center md:gap-8"
                >
                  <div className="text-5xl md:text-6xl mb-4 md:mb-0 md:flex-shrink-0" aria-hidden="true">{offer.emoji}</div>
                  <div className="flex-1">
                    <span className="inline-block px-3 py-1 bg-white/20 text-white text-xs font-bold rounded-full mb-2">
                      🔥 {offer.badge}
                    </span>
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-white mb-1">{offer.deal}</h3>
                    <p className="text-white/70 text-sm md:text-base">{offer.description}</p>
                  </div>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    className="mt-4 md:mt-0 md:flex-shrink-0 px-6 py-3 bg-white text-primary font-bold rounded-full hover:shadow-lg transition-all cursor-pointer whitespace-nowrap"
                  >
                    {offer.buttonText}
                  </motion.button>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {!expanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <p className="text-white/60 text-sm">
              {enabled.length} offer{enabled.length > 1 ? 's' : ''} available — tap Show to view
            </p>
          </motion.div>
        )}
      </div>
    </section>
  )
}
