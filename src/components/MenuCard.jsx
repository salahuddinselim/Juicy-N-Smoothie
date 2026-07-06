import { useState } from 'react'
import { m } from 'framer-motion'
import { Flame } from 'lucide-react'

function PriceDisplay({ price, originalPrice }) {
  const hasDiscount = originalPrice && originalPrice > price
  return (
    <span className="font-mono font-bold text-primary inline-flex items-center gap-1.5">
      {hasDiscount && <span className="text-gray-400 line-through text-xs">৳{originalPrice}</span>}
      ৳{price}
    </span>
  )
}

export default function MenuCard({ item, index, onSelect }) {
  const [imgSrc, setImgSrc] = useState(item.image)
  const [imgFailed, setImgFailed] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)
  const hasSizes = item.sizes && item.sizes.length > 0
  const hasPrice = item.price !== undefined && item.price !== null
  const hasDiscount = item.originalPrice && item.originalPrice > item.price
  const hasSizeDiscount = hasSizes && item.sizes.some(s => s.originalPrice && s.originalPrice > s.price)

  const handleImgError = () => {
    if (!imgFailed) {
      setImgFailed(true)
      setImgSrc(`https://picsum.photos/seed/${item.name.replace(/[^a-zA-Z0-9]/g, '-')}/400/300`)
    } else {
      setImgSrc(null)
    }
  }

  return (
    <m.article
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: index * 0.04 }}
      onClick={() => onSelect?.(item)}
      className="menu-card group"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 dark:bg-gray-800">
        {imgSrc ? (
          <>
            {!imgLoaded && <div className="absolute inset-0 shimmer" aria-hidden="true" />}
            <img src={imgSrc} alt={item.name}
              onError={handleImgError}
              onLoad={() => setImgLoaded(true)}
              className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-110 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
              loading="lazy"
              width={400} height={300} />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl bg-gradient-to-br from-primary/20 to-accent/20" aria-label="Menu item placeholder">🍽️</div>
        )}
        {(hasDiscount || hasSizeDiscount) && (
          <div className="absolute top-2 left-2 z-10">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-red-500 text-white text-xs font-bold rounded-full shadow-lg">
              <Flame className="w-3 h-3" fill="currentColor" aria-hidden="true" /> Discount
            </span>
          </div>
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
                <PriceDisplay price={s.price} originalPrice={s.originalPrice} />
              </div>
            ))}
          </div>
        ) : hasPrice ? (
          <div className="flex items-center justify-between">
            <PriceDisplay price={item.price} originalPrice={item.originalPrice} />
          </div>
        ) : null}
      </div>
    </m.article>
  )
}
