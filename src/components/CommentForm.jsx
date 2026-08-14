import { useState } from 'react'
import { m } from 'framer-motion'
import { Star } from 'lucide-react'
import { showToast } from './Toast'

const MAX_NAME_LEN = 100
const MAX_EMAIL_LEN = 254
const MAX_MESSAGE_LEN = 2000

export default function CommentForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '', rating: 0, website: '' })
  const [sending, setSending] = useState(false)
  const [hoveredStar, setHoveredStar] = useState(0)

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      showToast('Please fill in all fields', 'error')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      showToast('Please enter a valid email', 'error')
      return
    }

    setSending(true)
    try {
      const res = await fetch('/.netlify/functions/send-comment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      let data = {}
      try { data = await res.json() } catch { /* non-JSON error body (e.g. 404, 500) */ }
      if (!res.ok) {
        if (res.status === 429) throw new Error('Too many submissions. Please try again in a bit.')
        throw new Error(data.error || 'Failed to send')
      }
      showToast('Thanks for your feedback! We will review it soon.')
      setForm({ name: '', email: '', message: '', rating: 0, website: '' })
    } catch (err) {
      showToast(err.message || 'Something went wrong. Please try again.', 'error')
    } finally {
      setSending(false)
    }
  }

  return (
    <m.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="mt-8 p-6 bg-white dark:bg-[#1a2e25] rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="font-heading text-xl font-bold text-secondary dark:text-white mb-1">Leave a Comment</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">We'd love to hear your thoughts!</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Honeypot: hidden from sighted users and screen readers, but bots that
            autofill every input tend to fill it in. Server rejects silently. */}
        <input type="text" name="website" value={form.website} onChange={e => handleChange('website', e.target.value)}
          tabIndex={-1} autoComplete="off" aria-hidden="true"
          className="absolute -left-[9999px] w-px h-px overflow-hidden" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="comment-name" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Name</label>
            <input id="comment-name" type="text" value={form.name} onChange={e => handleChange('name', e.target.value)}
              placeholder="Your name" required maxLength={MAX_NAME_LEN}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#0f231a] text-base focus:outline-none focus:border-primary transition-colors" />
          </div>
          <div>
            <label htmlFor="comment-email" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Email</label>
            <input id="comment-email" type="email" value={form.email} onChange={e => handleChange('email', e.target.value)}
              placeholder="your@email.com" required maxLength={MAX_EMAIL_LEN}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#0f231a] text-base focus:outline-none focus:border-primary transition-colors" />
          </div>
        </div>

        <div>
          <label htmlFor="comment-message" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Message</label>
          <textarea id="comment-message" value={form.message} onChange={e => handleChange('message', e.target.value)}
            placeholder="Share your experience, suggestions, or feedback..."
            rows={4} required maxLength={MAX_MESSAGE_LEN}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#0f231a] text-base focus:outline-none focus:border-primary transition-colors resize-none" />
        </div>

        <div>
          <p className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Rating</p>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map(star => {
              const active = star <= (hoveredStar || form.rating)
              return (
                <button key={star} type="button"
                  onClick={() => handleChange('rating', star === form.rating ? 0 : star)}
                  onMouseEnter={() => setHoveredStar(star)}
                  onMouseLeave={() => setHoveredStar(0)}
                  aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}
                  className={`transition-all cursor-pointer ${active ? 'scale-110 text-accent' : 'text-gray-300 dark:text-gray-600 hover:text-accent/50'}`}>
                  <Star className="w-6 h-6" fill={active ? 'currentColor' : 'none'} strokeWidth={2} />
                </button>
              )
            })}
          </div>
        </div>

        <m.button type="submit" disabled={sending}
          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }}
          className="w-full py-3 bg-primary text-white font-bold rounded-full hover:bg-primary-dark transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
          {sending ? (
            <>
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Sending...
            </>
          ) : 'Send Feedback'}
        </m.button>
      </form>
    </m.div>
  )
}
