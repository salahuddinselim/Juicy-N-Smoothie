import { Home, UtensilsCrossed, Flame, Phone } from 'lucide-react'

export default function MobileBottomNav() {
  const navItems = [
    { href: '#hero', icon: Home, label: 'Home' },
    { href: '#menu', icon: UtensilsCrossed, label: 'Menu' },
    { href: '#offer', icon: Flame, label: 'Offers' },
    { href: '#contact', icon: Phone, label: 'Contact' },
  ]

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40" aria-label="Mobile navigation">
      <div className="glass-nav border-t border-gray-200/20 dark:border-gray-700/20 safe-bottom">
        <div className="flex justify-around py-2">
          {navItems.map((item) => (
            <a key={item.label} href={item.href}
              aria-label={item.label}
              className="mobile-nav-item flex flex-col items-center py-2 px-3 text-gray-600 dark:text-gray-400 cursor-pointer">
              <item.icon className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              <span className="text-xs mt-1">{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
