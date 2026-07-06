import { useEffect } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import { X, ChefHat } from 'lucide-react'

function PriceDisplay({ price, originalPrice }) {
  const hasDiscount = originalPrice && originalPrice > price
  return (
    <span className="font-mono font-bold text-primary inline-flex items-center gap-1.5">
      {hasDiscount && <span className="text-gray-400 line-through text-sm">৳{originalPrice}</span>}
      ৳{price}
    </span>
  )
}

export default function MenuItemModal({ item, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose() }
    if (item) document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [item, onClose])

  if (!item) return null

  const hasSizes = item.sizes && item.sizes.length > 0
  const hasPrice = item.price !== undefined && item.price !== null
  const hasIngredients = item.ingredients && item.ingredients.length > 0

  return (
    <AnimatePresence>
      <m.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <m.div
          initial={{ scale: 0.9, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 30 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          onClick={e => e.stopPropagation()}
          className="relative w-full max-w-md bg-white dark:bg-[#1a2e25] rounded-3xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
        >
          <button onClick={onClose}
            aria-label="Close item details"
            className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/30 hover:bg-black/50 text-white rounded-full flex items-center justify-center transition-colors cursor-pointer">
            <X className="w-4 h-4" />
          </button>

          <div className="relative aspect-[4/3] flex-shrink-0 bg-gray-100 dark:bg-gray-800">
            {item.image ? (
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-6xl bg-gradient-to-br from-primary/20 to-accent/20" aria-label="Menu item placeholder">🍽️</div>
            )}
          </div>

          <div className="p-6 overflow-y-auto">
            <h2 className="font-heading text-2xl font-bold text-secondary dark:text-white mb-3">{item.name}</h2>

            {hasSizes ? (
              <div className="space-y-2 mb-5">
                {item.sizes.map((s, i) => (
                  <div key={i} className="flex items-center justify-between text-sm border-b border-gray-100 dark:border-gray-800 pb-2 last:border-0">
                    <span className="text-gray-500 dark:text-gray-400">{s.size}</span>
                    <PriceDisplay price={s.price} originalPrice={s.originalPrice} />
                  </div>
                ))}
              </div>
            ) : hasPrice ? (
              <div className="mb-5 text-lg">
                <PriceDisplay price={item.price} originalPrice={item.originalPrice} />
              </div>
            ) : null}

            {hasIngredients && (
              <div>
                <p className="flex items-center gap-1.5 text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2.5">
                  <ChefHat className="w-4 h-4 text-primary" aria-hidden="true" /> Ingredients
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.ingredients.map((ing, i) => (
                    <span key={i}
                      className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </m.div>
      </m.div>
    </AnimatePresence>
  )
}
