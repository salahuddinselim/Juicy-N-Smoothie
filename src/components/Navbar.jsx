import { useState, useEffect, useMemo, useCallback } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import { Search, Menu, X } from 'lucide-react'
import { getCategoryIcon } from '../lib/categoryIcons'

export default function Navbar({ darkMode, setDarkMode, searchQuery, setSearchQuery, mobileMenuOpen, setMobileMenuOpen, activeCategory, setActiveCategory, data }) {
  const [scrolled, setScrolled] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [searchFocused, setSearchFocused] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSearchChange = useCallback((value) => {
    setSearchQuery(value)
    if (value.trim()) {
      const matches = data.menu
        .filter(item => item.name.toLowerCase().includes(value.toLowerCase()))
        .sort((a, b) => a.name.localeCompare(b.name))
        .slice(0, 8)
      setSuggestions(matches)
      setShowSuggestions(matches.length > 0)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }, [data.menu, setSearchQuery])

  const selectSuggestion = useCallback((name) => {
    setSearchQuery(name)
    setShowSuggestions(false)
    setMobileMenuOpen(false)
    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
  }, [setSearchQuery, setMobileMenuOpen])

  const categoryLinks = useMemo(() =>
    data.categories.filter(c => c.id !== 'all').map(c => ({
      id: c.id, href: '#menu', label: c.name, action: () => {
        setActiveCategory(c.id)
        setShowSuggestions(false)
      }
    })), [data.categories, setActiveCategory])

  const inputClasses = "w-full px-5 py-2.5 rounded-full bg-white/80 dark:bg-[#1a2e25]/80 border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-primary transition-all text-sm"

  return (
    <header>
      <m.nav
        initial={{ y: -100 }} animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled || mobileMenuOpen ? 'glass-nav shadow-lg' : ''}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <m.div className="flex items-center gap-3 cursor-pointer" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); setMobileMenuOpen(false); setSearchQuery(''); setShowSuggestions(false) }}>
              <span className="text-3xl md:text-4xl">🍹</span>
              <div>
                <span className="font-heading text-xl md:text-2xl font-bold text-secondary dark:text-white">{data.restaurant.name}</span>
                <p className="text-xs text-gray-500 dark:text-gray-400 -mt-1 hidden sm:block">Digital Menu</p>
              </div>
            </m.div>

            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <input type="text" value={searchQuery} onChange={(e) => handleSearchChange(e.target.value)}
                  onFocus={() => { setSearchFocused(true); if (suggestions.length) setShowSuggestions(true) }}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  placeholder="Search menu..." className={inputClasses}
                  aria-label="Search menu" role="searchbox" />
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
                {showSuggestions && (
                  <div role="listbox" aria-label="Search suggestions"
                    className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-[#1a2e25] rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50">
                    {suggestions.map(item => (
                      <button key={item.id} role="option" onMouseDown={() => selectSuggestion(item.name)}
                        className="w-full text-left px-4 py-2.5 hover:bg-primary/10 text-sm flex items-center justify-between gap-3 transition-colors cursor-pointer">
                        <span className="truncate font-medium">{item.name}</span>
                        <span className="text-primary font-mono text-xs flex-shrink-0">৳{item.price || item.sizes?.[0]?.price || '-'}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <m.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                onClick={() => setDarkMode(!darkMode)}
                aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                className="w-10 h-10 rounded-full bg-white/50 dark:bg-[#1a2e25]/50 flex items-center justify-center text-xl cursor-pointer hover:shadow-md transition-shadow">
                {darkMode ? '🌙' : '☀️'}
              </m.button>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                className="md:hidden w-10 h-10 rounded-full bg-white/50 dark:bg-[#1a2e25]/50 flex items-center justify-center cursor-pointer">
                {mobileMenuOpen ? <X size={20} className="text-gray-600 dark:text-gray-300" /> : <Menu size={20} className="text-gray-600 dark:text-gray-300" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <m.div initial={{ opacity: 0, maxHeight: 0 }} animate={{ opacity: 1, maxHeight: 600 }} exit={{ opacity: 0, maxHeight: 0 }} className="md:hidden pb-4 space-y-4 overflow-hidden">
                <div className="relative">
                  <input type="text" value={searchQuery} onChange={(e) => handleSearchChange(e.target.value)}
                    onFocus={() => { if (suggestions.length) setShowSuggestions(true) }}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                    placeholder="Search menu..." aria-label="Search menu"
                    className="w-full px-5 py-2.5 rounded-full bg-white/80 dark:bg-[#1a2e25]/80 border border-gray-200 dark:border-gray-700 focus:outline-none focus:border-primary text-base" />
                  <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" aria-hidden="true" />
                  {showSuggestions && (
                    <div role="listbox" aria-label="Search suggestions"
                      className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-[#1a2e25] rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50">
                      {suggestions.map(item => (
                        <button key={item.id} role="option" onMouseDown={() => selectSuggestion(item.name)}
                          className="w-full text-left px-4 py-2.5 hover:bg-primary/10 text-sm flex items-center justify-between gap-3 transition-colors cursor-pointer">
                          <span className="truncate font-medium">{item.name}</span>
                          <span className="text-primary font-mono text-xs flex-shrink-0">৳{item.price || item.sizes?.[0]?.price || '-'}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <p className="text-[11px] text-gray-400 dark:text-gray-500 font-semibold uppercase tracking-widest px-1 mb-3" id="category-heading">Browse Categories</p>
                  <div className="grid grid-cols-2 gap-2" role="list" aria-labelledby="category-heading">
                    {categoryLinks.map(link => {
                      const Icon = getCategoryIcon(link.id)
                      return (
                        <a key={link.id} href={link.href}
                          onClick={() => { link.action(); setMobileMenuOpen(false) }}
                          role="listitem"
                          className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all cursor-pointer border ${activeCategory === link.id ? 'bg-primary/15 border-primary/40 text-primary font-semibold' : 'bg-white/50 dark:bg-[#1a2e25]/50 border-gray-100 dark:border-gray-800 text-gray-700 dark:text-gray-300 hover:bg-primary/8 hover:border-primary/20'}`}>
                          <Icon className="w-5 h-5 flex-shrink-0" strokeWidth={2} aria-hidden="true" />
                          <span className="font-medium text-sm">{link.label}</span>
                        </a>
                      )
                    })}
                  </div>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </m.nav>
    </header>
  )
}
