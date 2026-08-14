import { useState, useEffect, useCallback, useRef } from 'react'
import { m, AnimatePresence } from 'framer-motion'
import { X, Flame, ChevronLeft, ChevronRight } from 'lucide-react'

const slideVariants = {
  enter: (direction) => ({ opacity: 0, x: direction > 0 ? 60 : -60 }),
  center: { opacity: 1, x: 0 },
  exit: (direction) => ({ opacity: 0, x: direction > 0 ? -60 : 60 }),
}

const DISMISS_KEY = 'jns_offer_dismissed_date'

function dismissedToday() {
  return localStorage.getItem(DISMISS_KEY) === new Date().toDateString()
}

export default function OfferPopup({ offers }) {
  const popupOffers = offers?.filter(o => o.enabled && o.popup) || []
  const alreadyDismissed = dismissedToday()
  const [visible, setVisible] = useState(popupOffers.length > 0 && !alreadyDismissed)
  const [minimized, setMinimized] = useState(false)
  const [dismissed, setDismissed] = useState(alreadyDismissed)
  const [countdown, setCountdown] = useState(10)
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const dismiss = useCallback(() => {
    localStorage.setItem(DISMISS_KEY, new Date().toDateString())
    setDismissed(true)
    setMinimized(false)
    setVisible(false)
  }, [])

  const minimize = useCallback(() => {
    setMinimized(true)
    setVisible(false)
  }, [])

  const reopen = useCallback(() => {
    setMinimized(false)
    setVisible(true)
    setCountdown(10)
  }, [])

  useEffect(() => {
    if (!visible || minimized || popupOffers.length === 0) return
    if (countdown <= 0) {
      minimize()
      return
    }
    const timer = setTimeout(() => setCountdown(c => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [visible, minimized, countdown, popupOffers.length, minimize])

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') minimize() }
    if (visible) document.addEventListener('keydown', handleEsc)
    return () => document.removeEventListener('keydown', handleEsc)
  }, [visible, minimize])

  const goTo = useCallback((i, dir = 1) => {
    setDirection(dir)
    setActiveIndex(i)
    setCountdown(10)
  }, [])

  const next = useCallback(() => {
    goTo((activeIndex + 1) % popupOffers.length, 1)
  }, [activeIndex, popupOffers.length, goTo])

  const prev = useCallback(() => {
    goTo((activeIndex - 1 + popupOffers.length) % popupOffers.length, -1)
  }, [activeIndex, popupOffers.length, goTo])

  const wasDraggingRef = useRef(false)

  const handleBackdropClick = useCallback(() => {
    if (wasDraggingRef.current) { wasDraggingRef.current = false; return }
    minimize()
  }, [minimize])

  const handleDragEnd = useCallback((e, info) => {
    // A swipe that releases just past the card edge can otherwise land on the
    // backdrop and trigger its onClick (which minimizes the popup). Suppress that.
    wasDraggingRef.current = true
    const threshold = 60
    if (popupOffers.length < 2) return
    if (info.offset.x < -threshold) {
      next()
    } else if (info.offset.x > threshold) {
      prev()
    }
  }, [popupOffers.length, next, prev])

  const active = popupOffers[activeIndex] || popupOffers[0]
  if (!active || dismissed) return null

  return (
    <>
      <AnimatePresence>
        {visible && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={handleBackdropClick}
          >
            <m.div
              initial={{ scale: 0.8, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 40 }}
              transition={{ type: "spring", duration: 0.6 }}
              onClick={e => e.stopPropagation()}
              className="relative w-full max-w-lg"
            >
              <div className="relative bg-white dark:bg-[#1a2e25] rounded-3xl shadow-2xl overflow-hidden">
                <button onClick={dismiss}
                  aria-label="Close offer"
                  className="absolute top-4 right-4 z-10 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">
                  <X className="w-4 h-4" />
                </button>

                {popupOffers.length > 1 && (
                  <>
                    <button onClick={prev}
                      aria-label="Previous offer"
                      className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-white/20 rounded-full items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">
                      <ChevronLeft className="w-5 h-5 text-white" />
                    </button>
                    <button onClick={next}
                      aria-label="Next offer"
                      className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-white/20 rounded-full items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">
                      <ChevronRight className="w-5 h-5 text-white" />
                    </button>
                  </>
                )}

                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <m.div key={activeIndex}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter" animate="center" exit="exit"
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    drag={popupOffers.length > 1 ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.15}
                    onDragEnd={handleDragEnd}
                    className={popupOffers.length > 1 ? 'cursor-grab active:cursor-grabbing touch-pan-y' : undefined}
                  >
                    <div className="relative bg-gradient-to-br from-primary via-primary-dark to-secondary p-8 text-white text-center">
                      <m.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-6xl mb-4"
                      >
                        {active.emoji}
                      </m.div>
                      <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-white/20 rounded-full text-xs font-bold tracking-wide uppercase mb-3">
                        <Flame className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true" /> {active.badge}
                      </span>
                      <h2 className="font-heading text-2xl md:text-3xl font-bold mb-2">{active.title}</h2>
                      <p className="text-white/90 text-lg font-semibold">{active.deal}</p>
                    </div>
                    <div className="p-6 text-center">
                      <p className="text-gray-600 dark:text-gray-300 mb-6">{active.description}</p>
                      {popupOffers.length > 1 && (
                        <>
                          <p className="sm:hidden text-xs text-gray-400 mb-3">Swipe for more offers</p>
                          <div className="flex justify-center gap-2 mb-4">
                            {popupOffers.map((_, i) => (
                              <button key={i} onClick={() => goTo(i, i > activeIndex ? 1 : -1)}
                                className={`w-2.5 h-2.5 rounded-full transition-all ${i === activeIndex ? 'bg-primary w-6' : 'bg-gray-300 dark:bg-gray-600'}`}
                                aria-label={`Go to offer ${i + 1}`}
                              />
                            ))}
                          </div>
                        </>
                      )}
                      <div className="flex items-center justify-center gap-2 text-xs text-gray-400 mb-4">
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10" />
                          <path d="M12 6v6l4 2" />
                        </svg>
                        Auto-minimizes in {countdown}s
                      </div>
                      <m.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                        onClick={minimize}
                        className="w-full py-3.5 bg-primary text-white font-bold rounded-full hover:bg-primary-dark transition-colors cursor-pointer"
                      >
                        {active.buttonText}
                      </m.button>
                    </div>
                  </m.div>
                </AnimatePresence>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {minimized && (
          <m.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={reopen}
            aria-label="Reopen offer"
            className="fixed bottom-24 md:bottom-8 left-4 z-50 flex items-center gap-2 px-4 py-3 bg-primary text-white rounded-full shadow-xl hover:bg-primary-dark transition-all cursor-pointer"
          >
            <span className="text-xl">{active.emoji}</span>
            <span className="text-sm font-bold whitespace-nowrap">{active.badge}</span>
          </m.button>
        )}
      </AnimatePresence>
    </>
  )
}
