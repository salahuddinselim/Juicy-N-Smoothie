import { useState, useEffect, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Clock, MapPin, ChevronLeft } from 'lucide-react'
import defaultData, { getData, saveData as saveLocal, getDataUrl } from './data'
import { fetchSiteData, saveSiteData, hasFirebaseConfig } from './firebase'

const catTheme = {
  'cha-coffee-juice': {
    gradient: 'from-amber-400 via-orange-400 to-rose-400',
    light: 'from-amber-100 via-orange-100 to-rose-100',
    dark: 'from-amber-900/30 via-orange-900/30 to-rose-900/30',
    glow: 'shadow-amber-400/30',
    text: 'text-amber-600 dark:text-amber-400',
    badge: 'bg-amber-500',
    emoji: '☕',
  },
  'fast-food': {
    gradient: 'from-red-500 via-rose-500 to-pink-500',
    light: 'from-red-100 via-rose-100 to-pink-100',
    dark: 'from-red-900/30 via-rose-900/30 to-pink-900/30',
    glow: 'shadow-red-400/30',
    text: 'text-red-600 dark:text-red-400',
    badge: 'bg-red-500',
    emoji: '🍔',
  },
  'bangla-vat': {
    gradient: 'from-emerald-500 via-green-500 to-teal-500',
    light: 'from-emerald-100 via-green-100 to-teal-100',
    dark: 'from-emerald-900/30 via-green-900/30 to-teal-900/30',
    glow: 'shadow-emerald-400/30',
    text: 'text-emerald-600 dark:text-emerald-400',
    badge: 'bg-emerald-500',
    emoji: '🍛',
  },
}

const bgIcons = ['🍹', '🍕', '🥤', '🍔', '🍛', '☕', '🍟', '🥟', '🍝']

function App() {
  const [data, setData] = useState(getData)
  const [loading, setLoading] = useState(true)
  const [view, setView] = useState('home')
  const [activeCategory, setActiveCategory] = useState(null)
  const [adminOpen, setAdminOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('jns_theme')
    if (savedTheme === 'dark') setDarkMode(true)
  }, [])

  useEffect(() => {
    if (darkMode) { document.documentElement.classList.add('dark'); localStorage.setItem('jns_theme', 'dark') }
    else { document.documentElement.classList.remove('dark'); localStorage.setItem('jns_theme', 'light') }
  }, [darkMode])

  useEffect(() => {
    const loadData = async () => {
      const fbData = await fetchSiteData()
      if (fbData) { setData(fbData); saveLocal(fbData) }
      setTimeout(() => setLoading(false), 600)
    }
    loadData()
  }, [])

  const saveSiteData = async (newData) => {
    setData(newData)
    saveLocal(newData)
    if (hasFirebaseConfig()) await saveSiteData(newData)
  }

  const selectCategory = (catId) => {
    setActiveCategory(catId)
    setView('menu')
  }

  const goHome = () => {
    setView('home')
    setActiveCategory(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (loading) return <LoadingScreen />

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAFBF7] to-[#f0f5f1] dark:from-[#0a1a14] dark:to-[#0d2018] transition-colors duration-500">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} data={data} view={view} goHome={goHome} />

      <main className="pt-14">
        <AnimatePresence mode="wait">
          {view === 'home' && <HomeView key="home" data={data} onSelectCategory={selectCategory} darkMode={darkMode} />}
          {view === 'menu' && (
            <MenuView key="menu" data={data} activeCategory={activeCategory} />
          )}
        </AnimatePresence>
      </main>

      <Footer data={data} onAdminClick={() => setAdminOpen(true)} />

      <div className="h-16" />

      <MobileBottomNav goHome={goHome} selectCategory={selectCategory} activeCategory={activeCategory} />

      {adminOpen && (
        <AdminPanel data={data} onSave={saveSiteData} onClose={() => setAdminOpen(false)} />
      )}
    </div>
  )
}

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#FAFBF7] to-[#e8f0ea] dark:from-[#0a1a14] dark:to-[#0d2018]"
    >
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, 10, -10, 0],
        }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        className="text-7xl mb-6 drop-shadow-2xl"
      >
        🍹
      </motion.div>
      <div className="relative w-44 h-2 bg-gray-200/50 dark:bg-gray-700/50 rounded-full overflow-hidden backdrop-blur-sm">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '200%' }}
          transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-gradient-to-r from-[#74a892] via-[#e8c88a] to-[#74a892] rounded-full"
        />
      </div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-4 text-sm font-medium text-gray-400 dark:text-gray-500 tracking-wide"
      >
        Loading deliciousness...
      </motion.p>
    </motion.div>
  )
}

function Navbar({ darkMode, setDarkMode, data, view, goHome }) {
  return (
    <motion.nav
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-40 bg-white/80 dark:bg-[#0a1a14]/80 backdrop-blur-xl border-b border-gray-100/50 dark:border-gray-800/50"
    >
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
        <motion.button
          onClick={goHome}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="flex items-center gap-2 cursor-pointer"
        >
          <motion.span
            animate={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="text-xl drop-shadow-lg"
          >
            🍹
          </motion.span>
          <span className="font-heading font-bold text-base text-[#2d4a3e] dark:text-white">
            {data.restaurant.name}
          </span>
        </motion.button>

        <div className="flex items-center gap-2">
          <motion.button
            onClick={() => setDarkMode(!darkMode)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-sm cursor-pointer shadow-sm"
          >
            {darkMode ? '☀️' : '🌙'}
          </motion.button>
        </div>
      </div>
    </motion.nav>
  )
}

function FloatingIcons() {
  const icons = useMemo(() =>
    bgIcons.map((icon, i) => ({
      icon,
      x: Math.random() * 90 + 5,
      y: Math.random() * 80 + 10,
      size: Math.random() * 24 + 16,
      duration: Math.random() * 6 + 4,
      delay: Math.random() * 3,
      drift: (Math.random() - 0.5) * 40,
    })), [])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map((item, i) => (
        <motion.div
          key={i}
          className="absolute opacity-[0.06] dark:opacity-[0.04]"
          style={{ left: `${item.x}%`, top: `${item.y}%`, fontSize: `${item.size}px` }}
          animate={{
            y: [0, -20 - item.drift, 0],
            x: [0, item.drift / 2, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: item.delay,
          }}
        >
          {item.icon}
        </motion.div>
      ))}
    </div>
  )
}

function HomeView({ data, onSelectCategory, darkMode }) {
  const mainCats = data.categories.filter(c => c.id !== 'all')

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <section className="relative overflow-hidden bg-gradient-to-br from-[#74a892]/20 via-[#e8c88a]/10 to-[#FAFBF7] dark:from-[#74a892]/10 dark:via-[#0a1a14] dark:to-[#0a1a14] pt-10 sm:pt-12 pb-6 sm:pb-8">
        <FloatingIcons />
        <div className="absolute top-10 right-10 w-48 sm:w-72 h-48 sm:h-72 rounded-full bg-[#74a892]/10 blur-3xl" />
        <div className="absolute bottom-0 left-10 w-64 sm:w-96 h-64 sm:h-96 rounded-full bg-[#e8c88a]/10 blur-3xl" />

        <div className="relative z-10 max-w-2xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="text-center"
          >
            <motion.div
              animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="text-5xl sm:text-6xl mb-2 sm:mb-3 drop-shadow-2xl inline-block"
            >
              🍹
            </motion.div>
            <div className="space-y-0.5 sm:space-y-1 mb-1 sm:mb-2">
              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
                <span className="bg-gradient-to-r from-[#74a892] to-[#5c8a75] bg-clip-text text-transparent">Juicy</span>{' '}
                <span className="text-[#2d4a3e] dark:text-white">n</span>{' '}
                <span className="bg-gradient-to-r from-[#e8c88a] to-[#d4a853] bg-clip-text text-transparent">Smoothie</span>
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-medium tracking-wide">
                {data.restaurant.tagline}
              </p>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center text-[10px] sm:text-xs text-gray-400 dark:text-gray-500 mt-1 sm:mt-2 mb-4 sm:mb-6 tracking-widest uppercase"
          >
            ✦ What's your craving? ✦
          </motion.p>

          <div className="grid gap-4 pb-2">
            {mainCats.map((cat, i) => {
              const theme = catTheme[cat.id] || catTheme['cha-coffee-juice']
              const count = data.menu.filter(item => item.category === cat.id).length
              return (
                <motion.button
                  key={cat.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.12, type: "spring", stiffness: 100 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onSelectCategory(cat.id)}
                  className="group relative overflow-hidden rounded-2xl p-0.5 cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${theme.gradient} opacity-90 group-hover:opacity-100 transition-opacity duration-300`} />
                  <div className="relative bg-white dark:bg-[#0d2018] rounded-2xl p-3 sm:p-5 m-[1px]">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${theme.gradient} flex items-center justify-center text-2xl sm:text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                        <span className="drop-shadow-lg">{cat.icon}</span>
                        <div className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center shadow">
                          <span className="text-[9px] sm:text-[10px] font-bold text-gray-700 dark:text-gray-200">{count}</span>
                        </div>
                      </div>
                      <div className="flex-1 text-left min-w-0">
                        <h2 className="font-heading text-base sm:text-lg font-bold text-[#2d4a3e] dark:text-white group-hover:translate-x-1 transition-transform truncate">
                          {cat.name}
                        </h2>
                        <p className={`text-[11px] sm:text-xs font-medium ${theme.text} mt-0.5`}>
                          {count} item{count !== 1 ? 's' : ''}
                        </p>
                      </div>
                      <motion.div
                        animate={{ x: [0, 3, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br ${theme.gradient} flex items-center justify-center shadow-lg flex-shrink-0`}
                      >
                        <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white rotate-180" />
                      </motion.div>
                    </div>
                  </div>
                </motion.button>
              )
            })}
          </div>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        {data.todayOffer?.enabled && <SpecialOffer offer={data.todayOffer} />}
        <AboutSection data={data} />
        <ContactSection data={data} />
      </section>
    </motion.div>
  )
}

function SpecialOffer({ offer }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 via-rose-500 to-pink-500 p-0.5 shadow-lg"
    >
      <div className="relative bg-white dark:bg-[#0d2018] rounded-2xl p-4 sm:p-5">
        <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-orange-200 to-rose-200 dark:from-orange-900/30 dark:to-rose-900/30 blur-2xl" />
        <div className="relative flex items-start gap-3 sm:gap-4">
          <motion.div
            animate={{ rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="text-2xl sm:text-3xl flex-shrink-0"
          >
            {offer.emoji || '🔥'}
          </motion.div>
          <div className="flex-1 min-w-0">
            <div className="inline-block px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 text-white text-[9px] sm:text-[10px] font-bold mb-1.5 sm:mb-2">
              {offer.badge || 'Today\'s Special'}
            </div>
            <h3 className="font-heading font-bold text-sm sm:text-base text-[#2d4a3e] dark:text-white mb-0.5 sm:mb-1">{offer.title}</h3>
            <p className="text-[13px] sm:text-sm font-semibold text-gray-800 dark:text-gray-200">{offer.deal}</p>
            {offer.description && (
              <p className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1 leading-relaxed">{offer.description}</p>
            )}
          </div>
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 flex items-center justify-center flex-shrink-0 shadow-lg mt-0.5"
          >
            <span className="text-white text-[10px] sm:text-xs">🔥</span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

function MenuView({ data, activeCategory }) {
  const category = data.categories.find(c => c.id === activeCategory)
  const items = data.menu.filter(item => item.category === activeCategory)
  const theme = catTheme[activeCategory] || catTheme['cha-coffee-juice']

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.25 }}
    >
      <section className={`relative overflow-hidden bg-gradient-to-b ${theme.light} dark:${theme.dark}`}>
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-gradient-to-br from-white/30 to-transparent blur-2xl" />
        <div className="max-w-2xl mx-auto px-4 pt-3 sm:pt-4 pb-2 sm:pb-3">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2.5 sm:gap-3"
          >
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br ${theme.gradient} flex items-center justify-center text-xl sm:text-2xl shadow-lg flex-shrink-0`}>
              {category?.icon || '🍽️'}
            </div>
            <div className="min-w-0">
              <h2 className="font-heading text-lg sm:text-xl font-bold text-[#2d4a3e] dark:text-white truncate">
                {category?.name || 'Menu'}
              </h2>
              <p className={`text-[11px] sm:text-xs font-medium ${theme.text}`}>
                {items.length} item{items.length !== 1 ? 's' : ''}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-4 py-3 sm:py-4 space-y-2.5 sm:space-y-3">
        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16 sm:py-20"
          >
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-5xl sm:text-6xl block mb-3 sm:mb-4"
            >
              🍽️
            </motion.span>
            <p className="text-sm sm:text-base text-gray-400 font-medium">No items yet — check back soon!</p>
          </motion.div>
        ) : (
          items.map((item, i) => (
            <MenuItem key={item.id} item={item} index={i} theme={theme} />
          ))
        )}

        <div className="h-4" />
      </div>
    </motion.div>
  )
}

function MenuItem({ item, index, theme }) {
  const [imgSrc, setImgSrc] = useState(item.image)
  const [imgFailed, setImgFailed] = useState(false)
  const hasSizes = item.sizes && item.sizes.length > 0
  const hasPrice = item.price !== undefined && item.price !== null

  const handleImgError = () => {
    if (!imgFailed) {
      setImgFailed(true)
      setImgSrc(null)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.04, type: "spring", stiffness: 150 }}
      whileHover={{ y: -2, scale: 1.005 }}
      className="group bg-white dark:bg-[#0d2018] rounded-xl shadow-sm hover:shadow-md border border-gray-100 dark:border-gray-800/80 overflow-hidden transition-all duration-300 active:scale-[0.99]"
    >
      <div className="flex">
        <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 flex-shrink-0 relative overflow-hidden">
          <div className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} opacity-10`} />
          {imgSrc ? (
            <img
              src={imgSrc}
              alt={item.name}
              onError={handleImgError}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-2xl sm:text-3xl bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700">
              {item.emoji || theme.emoji || '🍽️'}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/5 dark:to-black/20" />
        </div>
        <div className="flex-1 p-2.5 sm:p-3 md:p-4 flex flex-col justify-center min-w-0">
          <h3 className="font-heading font-bold text-gray-800 dark:text-white text-[13px] sm:text-sm md:text-[15px] leading-tight mb-1">
            {item.name}
          </h3>
          {hasSizes ? (
            <div className="space-y-0.5">
              {item.sizes.map((s, j) => (
                <div key={j} className="flex items-center justify-between text-[11px] sm:text-xs md:text-sm">
                  <span className="text-gray-500 dark:text-gray-400">{s.size}</span>
                  <span className="font-mono font-bold text-gray-800 dark:text-gray-200 bg-gray-100 dark:bg-gray-800 px-1.5 sm:px-2 py-0.5 rounded-md">
                    ৳{s.price}
                  </span>
                </div>
              ))}
            </div>
          ) : hasPrice ? (
            <div className="flex items-center mt-0.5">
              <span className="font-mono text-sm sm:text-base md:text-lg font-bold text-gray-900 dark:text-white bg-gradient-to-r from-[#74a892] to-[#5c8a75] bg-clip-text text-transparent">
                ৳{item.price}
              </span>
            </div>
          ) : null}
        </div>
      </div>
    </motion.div>
  )
}

function AboutSection({ data }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white/60 dark:bg-[#0d2018]/60 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-gray-100 dark:border-gray-800/50"
    >
      <div className="flex items-center gap-2 mb-2 sm:mb-3">
        <span className="text-base sm:text-lg">📖</span>
        <h3 className="font-heading font-bold text-sm sm:text-base text-[#2d4a3e] dark:text-white">About Us</h3>
      </div>
      <p className="text-[13px] sm:text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
        {data.restaurant.name} brings fresh flavors, handcrafted drinks, and delicious meals together in one modern dining experience.
      </p>
      <div className="flex gap-3 sm:gap-4 mt-2 sm:mt-3 text-[11px] sm:text-xs text-gray-400">
        <span className="flex items-center gap-1">⭐ <strong className="text-gray-600 dark:text-gray-300">4.8</strong> Rating</span>
        <span className="flex items-center gap-1">🍽️ <strong className="text-gray-600 dark:text-gray-300">{data.menu.length}+</strong> Items</span>
      </div>
    </motion.div>
  )
}

function ContactSection({ data }) {
  const contacts = [
    { icon: Phone, label: 'Call', value: data.restaurant.phone, href: `tel:${data.restaurant.phone.replace(/[^0-9+]/g, '')}` },
    { icon: Clock, label: 'Hours', value: data.restaurant.hours },
    { icon: MapPin, label: 'Location', value: data.restaurant.location },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white/60 dark:bg-[#0d2018]/60 backdrop-blur-sm rounded-2xl p-4 sm:p-5 border border-gray-100 dark:border-gray-800/50"
    >
      <div className="flex items-center gap-2 mb-2 sm:mb-3">
        <span className="text-base sm:text-lg">📍</span>
        <h3 className="font-heading font-bold text-sm sm:text-base text-[#2d4a3e] dark:text-white">Contact</h3>
      </div>
      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {contacts.map((item, i) => (
          item.href ? (
            <a key={i} href={item.href}
              className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 bg-white dark:bg-[#0d2018] rounded-xl border border-gray-100 dark:border-gray-800 text-[11px] sm:text-xs cursor-pointer hover:border-[#74a892]/30 hover:shadow-sm transition-all">
              <item.icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#74a892]" />
              <span className="text-gray-600 dark:text-gray-300 font-medium truncate max-w-[120px] sm:max-w-none">{item.value}</span>
            </a>
          ) : (
            <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 bg-white dark:bg-[#0d2018] rounded-xl border border-gray-100 dark:border-gray-800 text-[11px] sm:text-xs">
              <item.icon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#74a892]" />
              <span className="text-gray-600 dark:text-gray-300 font-medium truncate max-w-[120px] sm:max-w-none">{item.value}</span>
            </div>
          )
        ))}
      </div>
    </motion.div>
  )
}

function Footer({ data, onAdminClick }) {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      className="py-6 px-4 text-center"
    >
      <p className="text-xs text-gray-400 dark:text-gray-600 mb-2">
        🍹 {data.restaurant.name} &mdash; {data.restaurant.tagline}
      </p>
      <button
        onClick={onAdminClick}
        className="text-[10px] text-gray-300 dark:text-gray-700 hover:text-gray-500 dark:hover:text-gray-400 transition-colors cursor-pointer tracking-widest uppercase font-medium"
      >
        ⚙️ Admin
      </button>
    </motion.footer>
  )
}

function MobileBottomNav({ goHome, selectCategory, activeCategory }) {
  const navItems = [
    { id: 'home', icon: '🏠', label: 'Home', action: goHome },
    { id: 'cha-coffee-juice', icon: '☕', label: 'Drinks', action: () => selectCategory('cha-coffee-juice') },
    { id: 'fast-food', icon: '🍔', label: 'Fast Food', action: () => selectCategory('fast-food') },
    { id: 'bangla-vat', icon: '🍛', label: 'Bangla', action: () => selectCategory('bangla-vat') },
  ]

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/90 dark:bg-[#0a1a14]/90 backdrop-blur-xl border-t border-gray-100/50 dark:border-gray-800/50 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] dark:shadow-[0_-4px_20px_rgba(0,0,0,0.2)]" style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
      <div className="flex justify-around">
        {navItems.map((item) => {
          const isActive = item.id === 'home'
            ? activeCategory === null
            : activeCategory === item.id
          return (
            <motion.button
              key={item.id}
              onClick={item.action}
              whileTap={{ scale: 0.92 }}
              className={`flex flex-col items-center py-2 px-2 sm:px-3 transition-colors cursor-pointer relative flex-1 max-w-[80px] ${
                isActive ? 'text-[#74a892]' : 'text-gray-400 dark:text-gray-600'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="navDot"
                  className="absolute -top-0.5 w-6 h-1 rounded-full bg-[#74a892]"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className={`text-xl ${isActive ? 'scale-110' : ''} transition-transform`}>
                {item.icon}
              </span>
              <span className="text-[10px] mt-0.5 font-semibold tracking-wide whitespace-nowrap">{item.label}</span>
            </motion.button>
          )
        })}
      </div>
    </nav>
  )
}

function AdminPanel({ data, onSave, onClose }) {
  const [formData, setFormData] = useState(data)
  const [password, setPassword] = useState('')
  const [authenticated, setAuthenticated] = useState(false)
  const [tab, setTab] = useState('menu')
  const [newItem, setNewItem] = useState({ name: '', category: 'cha-coffee-juice', price: '', image: '' })
  const [saving, setSaving] = useState(false)
  const [saveMsg, setSaveMsg] = useState('')

  const handleAuth = () => {
    if (password === 'admin123') setAuthenticated(true)
    else alert('Incorrect password')
    setPassword('')
  }

  const handleSave = async () => {
    setSaving(true)
    await onSave(formData)
    setSaving(false)
    setSaveMsg('✓ Saved!')
    setTimeout(() => setSaveMsg(''), 2500)
  }

  const addMenuItem = () => {
    if (!newItem.name) return alert('Item name is required')
    const item = {
      id: Date.now(),
      name: newItem.name,
      category: newItem.category,
      image: newItem.image || `https://source.unsplash.com/800x600/?food`,
      price: newItem.price ? parseInt(newItem.price) : undefined,
      sizes: []
    }
    setFormData(prev => ({ ...prev, menu: [...prev.menu, item] }))
    setNewItem({ name: '', category: 'cha-coffee-juice', price: '', image: '' })
  }

  const removeItem = (id) => {
    if (confirm('Remove this item?'))
      setFormData(prev => ({ ...prev, menu: prev.menu.filter(i => i.id !== id) }))
  }

  const updateField = (section, field, value) => {
    setFormData(prev => ({ ...prev, [section]: { ...prev[section], [field]: value } }))
  }

  if (!authenticated) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring" }}
          className="bg-white dark:bg-[#0d2018] rounded-3xl p-8 max-w-sm w-full shadow-2xl border border-gray-100 dark:border-gray-800"
          onClick={e => e.stopPropagation()}
        >
          <div className="text-center mb-6">
            <motion.div
              animate={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-4xl mb-3"
            >
              🔐
            </motion.div>
            <h2 className="font-heading text-xl font-bold text-[#2d4a3e] dark:text-white">Admin Access</h2>
            <p className="text-xs text-gray-400 mt-1">Enter password to manage your menu</p>
          </div>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Password"
            onKeyDown={e => e.key === 'Enter' && handleAuth()}
            className="w-full px-5 py-3 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#0a1a14] focus:outline-none focus:border-[#74a892] focus:ring-2 focus:ring-[#74a892]/20 mb-4 text-center text-sm transition-all"
          />
          <div className="flex gap-3">
            <button
              onClick={handleAuth}
              className="flex-1 py-3 bg-gradient-to-r from-[#74a892] to-[#5c8a75] text-white font-bold rounded-full hover:shadow-lg hover:shadow-[#74a892]/30 transition-all cursor-pointer text-sm"
            >
              Login
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 font-bold rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer text-sm"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex bg-black/60 backdrop-blur-sm"
    >
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
        className="flex-1 overflow-y-auto bg-white dark:bg-[#0a1a14] m-3 rounded-2xl shadow-2xl max-w-2xl mx-auto border border-gray-100 dark:border-gray-800"
        onClick={e => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white dark:bg-[#0a1a14] rounded-t-2xl border-b border-gray-100 dark:border-gray-800">
          <div className="flex items-center justify-between p-4">
            <h2 className="font-heading text-base font-bold text-[#2d4a3e] dark:text-white">⚙️ Dashboard</h2>
            <div className="flex items-center gap-2">
              <span className="text-xs text-green-600 font-medium">{saveMsg}</span>
              <motion.button
                onClick={handleSave}
                disabled={saving}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-[#74a892] to-[#5c8a75] text-white rounded-full text-xs font-bold hover:shadow-lg hover:shadow-[#74a892]/30 transition-all cursor-pointer disabled:opacity-50"
              >
                {saving ? 'Saving...' : '💾 Save'}
              </motion.button>
              <button
                onClick={onClose}
                className="p-2 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                ✕
              </button>
            </div>
          </div>
          <div className="flex gap-2 px-4 pb-3 overflow-x-auto">
            {[
              { id: 'menu', label: '📋 Menu' },
              { id: 'info', label: '🏪 Info' },
              { id: 'offer', label: '🔥 Offer' },
            ].map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  tab === t.id
                    ? 'bg-[#2d4a3e] text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 pb-28">
          {tab === 'menu' && (
            <div>
              <p className="text-xs text-gray-400 mb-3">Edit items or add new ones. Changes go live instantly after saving.</p>
              <div className="space-y-2 mb-6">
                {formData.menu.map(item => (
                  <div key={item.id} className="flex items-center justify-between bg-gray-50 dark:bg-[#0d2018] rounded-xl p-3 border border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-10 h-10 rounded-xl bg-gray-200 dark:bg-gray-700 flex-shrink-0 overflow-hidden">
                        <img src={item.image} alt="" className="w-full h-full object-cover" onError={e => e.target.style.display = 'none'} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <input value={item.name} onChange={e => {
                          const updated = formData.menu.map(m => m.id === item.id ? { ...m, name: e.target.value } : m)
                          setFormData(prev => ({ ...prev, menu: updated }))
                        }}
                          className="font-medium text-sm bg-transparent border-b border-transparent hover:border-gray-300 focus:border-[#74a892] outline-none w-full" />
                        <div className="flex items-center gap-2 mt-1">
                          <select value={item.category} onChange={e => {
                            const updated = formData.menu.map(m => m.id === item.id ? { ...m, category: e.target.value } : m)
                            setFormData(prev => ({ ...prev, menu: updated }))
                          }}
                            className="text-xs bg-gray-100 dark:bg-gray-700 rounded-lg px-2 py-1 outline-none border-0">
                            {formData.categories.filter(c => c.id !== 'all').map(c => (
                              <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                          </select>
                          {item.sizes?.length ? (
                            <span className="text-xs text-gray-400">{item.sizes.length} sizes</span>
                          ) : (
                            <input value={item.price || ''} onChange={e => {
                              const updated = formData.menu.map(m => m.id === item.id ? { ...m, price: e.target.value ? parseInt(e.target.value) : undefined } : m)
                              setFormData(prev => ({ ...prev, menu: updated }))
                            }}
                              type="number" placeholder="Price" className="w-20 text-xs bg-gray-100 dark:bg-gray-700 rounded-lg px-2 py-1 outline-none border-0" />
                          )}
                        </div>
                      </div>
                    </div>
                    <button onClick={() => removeItem(item.id)}
                      className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-full text-red-400 hover:text-red-600 cursor-pointer flex-shrink-0 ml-2 transition-colors">
                      🗑️
                    </button>
                  </div>
                ))}
              </div>

              <div className="bg-gray-50 dark:bg-[#0d2018] rounded-2xl p-4 border border-gray-100 dark:border-gray-800">
                <h4 className="font-bold text-sm mb-3 text-[#2d4a3e] dark:text-white">➕ Add New Item</h4>
                <div className="grid grid-cols-2 gap-2">
                  <input value={newItem.name} onChange={e => setNewItem(p => ({ ...p, name: e.target.value }))}
                    placeholder="Item name" className="col-span-2 px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0a1a14] text-sm focus:outline-none focus:border-[#74a892]" />
                  <select value={newItem.category} onChange={e => setNewItem(p => ({ ...p, category: e.target.value }))}
                    className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0a1a14] text-sm focus:outline-none focus:border-[#74a892]">
                    {formData.categories.filter(c => c.id !== 'all').map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                  <input value={newItem.price} onChange={e => setNewItem(p => ({ ...p, price: e.target.value }))}
                    placeholder="Price (৳)" type="number" className="px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0a1a14] text-sm focus:outline-none focus:border-[#74a892]" />
                  <input value={newItem.image} onChange={e => setNewItem(p => ({ ...p, image: e.target.value }))}
                    placeholder="Image URL (optional)" className="col-span-2 px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0a1a14] text-sm focus:outline-none focus:border-[#74a892]" />
                </div>
                <button onClick={addMenuItem}
                  className="mt-3 w-full py-3 bg-gradient-to-r from-[#74a892] to-[#5c8a75] text-white font-bold rounded-xl hover:shadow-lg hover:shadow-[#74a892]/30 transition-all cursor-pointer text-sm">
                  + Add Item
                </button>
              </div>
            </div>
          )}

          {tab === 'info' && (
            <div className="space-y-4">
              <p className="text-xs text-gray-400 mb-2">Update your restaurant details shown to customers.</p>
              {[
                { label: 'Restaurant Name', section: 'restaurant', field: 'name' },
                { label: 'Tagline', section: 'restaurant', field: 'tagline' },
                { label: 'Phone', section: 'restaurant', field: 'phone' },
                { label: 'Hours', section: 'restaurant', field: 'hours' },
                { label: 'Location', section: 'restaurant', field: 'location' },
              ].map(item => (
                <div key={item.field}>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">{item.label}</label>
                  <input value={formData[item.section]?.[item.field] || ''}
                    onChange={e => updateField(item.section, item.field, e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0d2018] text-sm focus:outline-none focus:border-[#74a892]" />
                </div>
              ))}
            </div>
          )}

          {tab === 'offer' && (
            <div className="space-y-4">
              <p className="text-xs text-gray-400 mb-2">Toggle and edit today's special offer.</p>
              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-gray-600 dark:text-gray-400">Show Offer</label>
                <button onClick={() => updateField('todayOffer', 'enabled', !formData.todayOffer.enabled)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${formData.todayOffer.enabled ? 'bg-[#74a892]' : 'bg-gray-300 dark:bg-gray-600'}`}>
                  <motion.div
                    animate={{ x: formData.todayOffer.enabled ? 24 : 2 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow"
                  />
                </button>
              </div>
              {[
                { label: 'Badge', section: 'todayOffer', field: 'badge' },
                { label: 'Title', section: 'todayOffer', field: 'title' },
                { label: 'Deal', section: 'todayOffer', field: 'deal' },
                { label: 'Description', section: 'todayOffer', field: 'description' },
              ].map(item => (
                <div key={item.field}>
                  <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">{item.label}</label>
                  <input value={formData[item.section]?.[item.field] || ''}
                    onChange={e => updateField(item.section, item.field, e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0d2018] text-sm focus:outline-none focus:border-[#74a892]" />
                </div>
              ))}
            </div>
          )}
        </div>

        {hasFirebaseConfig() && (
          <div className="sticky bottom-0 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 border-t border-green-200 dark:border-green-900/50 p-3 text-center">
            <p className="text-xs text-green-700 dark:text-green-400 font-medium flex items-center justify-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Firebase connected — changes save globally
            </p>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

export default App
