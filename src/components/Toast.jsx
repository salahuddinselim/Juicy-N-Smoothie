import { useState, useEffect, useCallback } from 'react'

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

  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 z-[60] flex flex-col gap-2 pointer-events-none">
      {toasts.map(t => (
        <div key={t.id}
          className={`px-6 py-3 rounded-2xl text-white font-bold text-sm shadow-lg ${t.type === 'success' ? 'bg-[#74a892]' : 'bg-red-500'}`}>
          {t.message}
        </div>
      ))}
    </div>
  )
}
