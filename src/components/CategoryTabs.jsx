import { motion } from 'framer-motion'

export default function CategoryTabs({ activeCategory, setActiveCategory, categories }) {
  return (
    <section className="py-6 px-4 sticky top-16 md:top-20 z-30 bg-bg-light/95 dark:bg-[#0f231a]/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto">
        <div className="category-scroll" role="tablist" aria-label="Menu categories">
          {categories.map((category) => (
            <motion.button key={category.id} onClick={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              role="tab"
              aria-selected={activeCategory === category.id}
              className={`category-btn flex-shrink-0 ${activeCategory === category.id ? 'active' : ''}`}>
              <span className="text-lg" aria-hidden="true">{category.icon}</span>
              <span>{category.name}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
