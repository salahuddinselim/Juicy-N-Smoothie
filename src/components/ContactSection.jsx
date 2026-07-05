import { useState } from 'react'
import { m } from 'framer-motion'
import { Phone, Instagram, Facebook, Clock, MapPin } from 'lucide-react'
import CommentForm from './CommentForm'

export default function ContactSection({ data }) {
  const [mapActive, setMapActive] = useState(false)
  const contactItems = [
    { icon: Phone, label: 'Phone', value: data.restaurant.phone, href: `tel:${data.restaurant.phone.replace(/[^0-9+]/g, '')}` },
    { icon: Instagram, label: 'Instagram', value: '@juicy_nsmoothie', href: data.social?.instagram || '#', isSocial: true },
    { icon: Facebook, label: 'Facebook', value: '@JuicyNSmoothie', href: data.social?.facebook || '#', isSocial: true },
    { icon: Clock, label: 'Hours', value: data.restaurant.hours, href: '#' },
  ]

  return (
    <section id="contact" className="py-16 px-4 bg-gray-100/50 dark:bg-[#0a1a14]/50">
      <div className="max-w-5xl mx-auto">
        <m.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="font-heading text-3xl md:text-4xl font-bold text-center mb-10">
          <span className="text-secondary dark:text-white">Contact</span>{' '}
          <span className="text-primary">Us</span>
        </m.h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {contactItems.map((item, i) => (
            <m.a key={i} href={item.href} target={item.isSocial ? '_blank' : undefined}
              rel={item.isSocial ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1 }} whileHover={{ scale: 1.05 }}
              className="glass rounded-2xl p-6 text-center hover:bg-primary/10 transition-colors cursor-pointer"
              aria-label={`${item.label}: ${item.value}`}>
              <item.icon className="w-8 h-8 mx-auto mb-3 text-primary" aria-hidden="true" />
              <p className="font-semibold text-sm">{item.label}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.value}</p>
            </m.a>
          ))}
        </div>
        <m.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="mt-8 p-6 bg-gray-200/50 dark:bg-[#0a1a14]/50 rounded-2xl">
          <div className="flex items-center justify-center gap-2 text-gray-500 mb-4">
            <MapPin className="w-5 h-5" aria-hidden="true" />
            <span>Location</span>
          </div>
          <div className="relative h-48 md:h-64 w-full rounded-xl overflow-hidden shadow-inner">
            <iframe title="Juicy N Smoothie Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14600.755647941447!2d90.40346808715817!3d23.811880500000015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c72417d4fd31%3A0x338ff98cff5b4568!2sJuicy%20N%20Smoothie!5e0!3m2!1sen!2sbd!4v1778789175762!5m2!1sen!2sbd"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade">
            </iframe>
            {!mapActive && (
              <button type="button" onClick={() => setMapActive(true)}
                aria-label="Activate map to interact with it"
                className="absolute inset-0 w-full h-full flex items-center justify-center bg-black/20 hover:bg-black/30 transition-colors cursor-pointer">
                <span className="px-4 py-2 bg-white dark:bg-[#1a2e25] text-gray-700 dark:text-gray-200 text-sm font-semibold rounded-full shadow-lg">
                  Tap to interact with map
                </span>
              </button>
            )}
          </div>
        </m.div>

        <CommentForm />
      </div>
    </section>
  )
}
