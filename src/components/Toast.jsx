import { useState, useEffect, useCallback } from 'react'
import { m, AnimatePresence } from 'framer-motion'

let toastId = 0
let toastCallback = null

export function showToast(message, type = 'success') {
  if (toastCallback) toastCallback(message, type)
}

export function confirmAction(message) {
  return window.confirm(message)
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type) => {
    const id = ++toastId
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 3000)
  }, [])

  useEffect(() => {
    toastCallback = addToast
    return () => { toastCallback = null }
  }, [addToast])

  return (
    <div className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[60] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map(t => (
          <m.div key={t.id}
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            className={`px-6 py-3 rounded-2xl text-white font-bold text-sm shadow-lg ${t.type === 'success' ? 'bg-[#74a892]' : 'bg-red-500'}`}>
            {t.message}
          </m.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
