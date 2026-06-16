import { useState, useEffect, lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import defaultData, { getData, saveData, getDataUrl } from './data'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import CategoryTabs from './components/CategoryTabs'
import MenuSection from './components/MenuSection'
import SpecialOffer from './components/SpecialOffer'
import OfferPopup from './components/OfferPopup'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import MobileBottomNav from './components/MobileBottomNav'
import ToastContainer from './components/Toast'

const AdminPanel = lazy(() => import('./components/AdminPanel'))

function App() {
  const [data, setData] = useState(null)
  const [darkMode, setDarkMode] = useState(false)
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [adminOpen, setAdminOpen] = useState(false)
  const [adminTab, setAdminTab] = useState('menu')
  const [editItem, setEditItem] = useState(null)

  useEffect(() => {
    const savedTheme = localStorage.getItem('jns_theme')
    if (savedTheme === 'dark') setDarkMode(true)
    const dataUrl = getDataUrl()
    if (dataUrl) {
      fetch(dataUrl)
        .then(res => { if (!res.ok) throw new Error('Fetch failed'); return res.json() })
        .then(remote => {
          const merged = { ...defaultData, ...remote, menu: remote.menu || defaultData.menu, categories: remote.categories || defaultData.categories }
          setData(merged)
        })
        .catch(() => {
          setData(getData())
        })
    } else {
      setData(getData())
    }
  }, [])

  useEffect(() => {
    if (darkMode) { document.documentElement.classList.add('dark'); localStorage.setItem('jns_theme', 'dark') }
    else { document.documentElement.classList.remove('dark'); localStorage.setItem('jns_theme', 'light') }
  }, [darkMode])

  const saveSiteData = (newData) => {
    setData(newData)
    saveData(newData)
  }

  if (!data) return <LoadingScreen />

  return (
    <div className="min-h-screen bg-bg-light dark:bg-[#0f231a] transition-colors duration-300">
      <Navbar
        darkMode={darkMode} setDarkMode={setDarkMode}
        searchQuery={searchQuery} setSearchQuery={setSearchQuery}
        mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen}
        activeCategory={activeCategory} setActiveCategory={setActiveCategory}
        data={data}
      />
      <main>
        <HeroSection data={data} />
        <div className="hidden md:block">
          <CategoryTabs activeCategory={activeCategory} setActiveCategory={setActiveCategory} categories={data.categories} />
        </div>
        <MenuSection activeCategory={activeCategory} searchQuery={searchQuery} menu={data.menu} categories={data.categories} />
        <SpecialOffer offers={data.offers || (data.todayOffer?.enabled ? [data.todayOffer] : [])} />
        <AboutSection data={data} />
        <ContactSection data={data} />
      </main>
      <OfferPopup offers={data.offers || (data.todayOffer?.enabled ? [data.todayOffer] : [])} />
      <Footer data={data} onAdminClick={() => setAdminOpen(true)} />
      <MobileBottomNav />
      <div className="h-20 md:hidden" />
      {adminOpen && (
        <Suspense fallback={
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="text-white text-lg font-bold">Loading admin panel...</div>
          </div>
        }>
          <AdminPanel
            data={data} onSave={saveSiteData} onClose={() => setAdminOpen(false)}
            tab={adminTab} setTab={setAdminTab} editItem={editItem} setEditItem={setEditItem}
          />
        </Suspense>
      )}
      <ToastContainer />
    </div>
  )
}

export default App
