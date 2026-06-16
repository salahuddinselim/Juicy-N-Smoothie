import { useMemo } from 'react'
import { motion } from 'framer-motion'
import MenuCard from './MenuCard'

export default function MenuSection({ activeCategory, searchQuery, menu, categories }) {
  const isFiltered = useMemo(() => activeCategory !== 'all' || !!searchQuery, [activeCategory, searchQuery])

  const filteredItems = useMemo(() =>
    menu.filter(item => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    }), [menu, activeCategory, searchQuery])

  const grouped = useMemo(() => {
    const g = {}
    if (!isFiltered) {
      categories.filter(c => c.id !== 'all').forEach(c => {
        const items = menu.filter(item => item.category === c.id)
        if (items.length > 0) g[c.id] = { category: c, items }
      })
    }
    return g
  }, [menu, categories, isFiltered])

  return (
    <section id="menu" className="py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-heading text-2xl md:text-3xl font-bold">
            <span className="text-secondary dark:text-white">Our</span>{' '}
            <span className="text-primary">Menu</span>
          </h2>
          <span className="text-sm text-gray-500 dark:text-gray-400">{filteredItems.length} items</span>
        </div>

        {filteredItems.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
            <span className="text-6xl block mb-4" aria-hidden="true">🔍</span>
            <p className="text-gray-500 text-lg">No items found</p>
          </motion.div>
        ) : !isFiltered ? (
          <div className="space-y-10">
            {Object.entries(grouped).map(([catId, { category, items }]) => (
              <div key={catId}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl" aria-hidden="true">{category.icon}</span>
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-secondary dark:text-white">
                    {category.name}
                  </h3>
                  <span className="text-sm text-gray-400">({items.length})</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                  {items.map((item, index) => (
                    <MenuCard key={item.id} item={item} index={index} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {filteredItems.map((item, index) => (
              <MenuCard key={item.id} item={item} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
