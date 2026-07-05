import { m } from 'framer-motion'
import { Phone } from 'lucide-react'

export default function OrderFab({ data }) {
  const phone = data.restaurant?.phone
  if (!phone) return null

  return (
    <m.a
      href={`tel:${phone.replace(/[^0-9+]/g, '')}`}
      aria-label={`Call to order: ${phone}`}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring' }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-24 md:bottom-8 right-4 md:right-8 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white flex items-center justify-center cursor-pointer"
      style={{ boxShadow: '0 0 6px rgba(116,168,146,0.35), 0 8px 16px rgba(116,168,146,0.3)' }}
    >
      <Phone className="w-6 h-6" aria-hidden="true" />
    </m.a>
  )
}
