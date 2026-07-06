import { m } from 'framer-motion'
import { getCategoryIcon } from '../lib/categoryIcons'

export default function CategoryTabs({ activeCategory, setActiveCategory, categories }) {
  return (
    <section className="py-6 px-4 sticky top-16 md:top-20 z-30 bg-bg-light/95 dark:bg-[#0f231a]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto">
        <div className="category-scroll" role="tablist" aria-label="Menu categories">
          {categories.map((category) => {
            const Icon = getCategoryIcon(category.id)
            const isActive = activeCategory === category.id
            return (
              <m.button key={category.id} onClick={() => setActiveCategory(category.id)}
                whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                role="tab"
                aria-selected={isActive}
                className={`category-btn flex-shrink-0 ${isActive ? 'active' : ''}`}>
                {isActive && (
                  <m.span layoutId="categoryIndicator" className="category-btn-indicator"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                )}
                <span className="category-btn-content">
                  <Icon className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  <span>{category.name}</span>
                </span>
              </m.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
