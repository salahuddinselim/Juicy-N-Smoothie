import { useState } from 'react'
import { motion } from 'framer-motion'

export default function MenuCard({ item, index }) {
  const [imgSrc, setImgSrc] = useState(item.image)
  const [imgFailed, setImgFailed] = useState(false)
  const hasSizes = item.sizes && item.sizes.length > 0
  const hasPrice = item.price !== undefined && item.price !== null

  const handleImgError = () => {
    if (!imgFailed) {
      setImgFailed(true)
      setImgSrc(`https://picsum.photos/seed/${item.name.replace(/[^a-zA-Z0-9]/g, '-')}/400/300`)
    } else {
      setImgSrc(null)
    }
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: index * 0.04 }}
      className="menu-card group">
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-800">
        {imgSrc ? (
          <img src={imgSrc} alt={item.name}
            onError={handleImgError}
            className="w-full h-full object-cover"
            loading="lazy"
            width={400} height={300} />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl bg-gradient-to-br from-primary/20 to-accent/20" aria-label="Menu item placeholder">🍽️</div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="p-4">
        <h3 className="font-heading text-base font-bold mb-2 text-gray-800 dark:text-white leading-tight">{item.name}</h3>
        {hasSizes ? (
          <div className="space-y-1.5">
            {item.sizes.map((s, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">{s.size}</span>
                <span className="font-mono font-bold text-primary">৳{s.price}</span>
              </div>
            ))}
          </div>
        ) : hasPrice ? (
          <div className="flex items-center justify-between">
            <span className="font-mono text-lg font-bold text-primary">৳{item.price}</span>
          </div>
        ) : null}
      </div>
    </motion.article>
  )
}
