import { useState, useEffect } from 'react'
import { getData } from './data'
import { fetchSiteData } from './lib/fetchSiteData'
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
import OrderFab from './components/OrderFab'

function App() {
  const [data, setData] = useState(null)
  const [darkMode, setDarkMode] = useState(false)
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const savedTheme = localStorage.getItem('jns_theme')
    if (savedTheme === 'dark') setDarkMode(true)

    fetchSiteData()
      .then(sanityData => setData(sanityData || getData()))
      .catch(() => setData(getData()))
  }, [])

  useEffect(() => {
    if (darkMode) { document.documentElement.classList.add('dark'); localStorage.setItem('jns_theme', 'dark') }
    else { document.documentElement.classList.remove('dark'); localStorage.setItem('jns_theme', 'light') }
  }, [darkMode])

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
        <CategoryTabs activeCategory={activeCategory} setActiveCategory={setActiveCategory} categories={data.categories} />
        <MenuSection activeCategory={activeCategory} searchQuery={searchQuery} menu={data.menu} categories={data.categories} />
        <SpecialOffer offers={data.offers || (data.todayOffer?.enabled ? [data.todayOffer] : [])} />
        <AboutSection data={data} />
        <ContactSection data={data} />
      </main>
      <OfferPopup offers={data.offers || (data.todayOffer?.enabled ? [data.todayOffer] : [])} />
      <Footer data={data} />
      <MobileBottomNav />
      <OrderFab data={data} />
      <div className="h-20 md:hidden" />
      <ToastContainer />
    </div>
  )
}

export default App
