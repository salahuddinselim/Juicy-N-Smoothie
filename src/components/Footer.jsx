import { m } from 'framer-motion'
import { Facebook, Instagram, Twitter, Linkedin, ShieldCheck } from 'lucide-react'

export default function Footer({ data }) {
  const socialLinks = [
    { icon: Facebook, name: 'Facebook', href: data.social?.facebook || '#' },
    { icon: Instagram, name: 'Instagram', href: data.social?.instagram || '#' },
    { icon: Twitter, name: 'Twitter', href: data.social?.twitter || '#' },
  ]

  return (
    <footer className="py-10 px-4 bg-gradient-to-r from-secondary to-[#1a2e25] text-white select-none">
      <div className="max-w-5xl mx-auto text-center">
        <div className="flex justify-center gap-4 mb-6">
          {socialLinks.map((link, i) => (
            <m.a key={i} href={link.href} target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -5 }}
              aria-label={`Follow us on ${link.name}`}
              className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-primary transition-colors cursor-pointer">
              <link.icon className="w-5 h-5" aria-hidden="true" />
            </m.a>
          ))}
        </div>
        <h3 className="font-heading text-2xl font-bold mb-2">🍹 {data.restaurant.name}</h3>
        <p className="text-white/80 mb-4">{data.restaurant.tagline}</p>
        <div className="flex flex-wrap justify-center gap-4 mb-6 text-sm">
          <a href={data.developer?.linkedin || '#'} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-white/70 hover:text-accent transition-colors cursor-pointer">
            <Linkedin className="w-4 h-4" aria-hidden="true" /> Developer
          </a>
          <a href={data.developer?.instagram || '#'} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-white/70 hover:text-accent transition-colors cursor-pointer">
            <Instagram className="w-4 h-4" aria-hidden="true" /> Instagram
          </a>
        </div>
        <div className="border-t border-white/20 pt-6 mt-6">
          <p className="text-white/50 text-xs mb-1 inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" /> {data.sabrware?.tagline || 'Protected by SabrWare'}
          </p>
          <p className="text-white/60 text-sm mb-2">
            A <span className="text-accent font-semibold">{data.sabrware?.name || 'SabrWare'}</span> Product
          </p>
          <div className="flex justify-center gap-4 text-xs">
            <a href="/privacy.html" className="text-white/40 hover:text-white/70 transition-colors cursor-pointer">Privacy Policy</a>
            <span className="text-white/20">·</span>
            <a href="/terms.html" className="text-white/40 hover:text-white/70 transition-colors cursor-pointer">Terms of Service</a>
          </div>
          <p className="text-white/20 text-xs mt-3 select-none">
            © 2024 {data.restaurant.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
