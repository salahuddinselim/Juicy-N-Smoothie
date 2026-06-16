import { useState, useEffect, useRef, useCallback } from 'react'
import { Save, XCircle, ExternalLink, X } from 'lucide-react'
import { getData, resetData, getDataUrl, setDataUrl, exportDataAsJson } from '../data'
import { showToast } from './Toast'

const AUTH_KEY = 'jns_auth_hash'

async function hashPassword(password) {
  const encoder = new TextEncoder()
  const data = encoder.encode(password)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('')
}

async function isPasswordSet() {
  return !!localStorage.getItem(AUTH_KEY)
}

async function verifyPassword(password) {
  const stored = localStorage.getItem(AUTH_KEY)
  if (!stored) return false
  const hash = await hashPassword(password)
  return hash === stored
}

async function setPassword(password) {
  const hash = await hashPassword(password)
  localStorage.setItem(AUTH_KEY, hash)
}

export default function AdminPanel({ data, onSave, onClose, tab, setTab, editItem, setEditItem }) {
  const [formData, setFormData] = useState(data)
  const [newItem, setNewItem] = useState({ name: '', category: 'pizza', price: '', originalPrice: '', image: '', sizes: [] })
  const [password, setPassword] = useState('')
  const [authenticated, setAuthenticated] = useState(false)
  const [setupMode, setSetupMode] = useState(false)
  const [setupPassword, setSetupPassword] = useState('')
  const [setupConfirm, setSetupConfirm] = useState('')
  const [loading, setLoading] = useState(true)
  const panelRef = useRef(null)
  const loginInputRef = useRef(null)

  useEffect(() => {
    isPasswordSet().then(setup => {
      setSetupMode(!setup)
      setLoading(false)
    })
  }, [])

  useEffect(() => {
    if (!authenticated && !loading) {
      setTimeout(() => loginInputRef.current?.focus(), 100)
    }
  }, [authenticated, loading])

  useEffect(() => {
    if (!authenticated || !panelRef.current) return
    const panel = panelRef.current
    const focusable = panel.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    const handleTab = (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === first) { e.preventDefault(); last.focus() }
        } else {
          if (document.activeElement === last) { e.preventDefault(); first.focus() }
        }
      }
      if (e.key === 'Escape') onClose()
    }

    first?.focus()
    panel.addEventListener('keydown', handleTab)
    return () => panel.removeEventListener('keydown', handleTab)
  }, [authenticated, onClose])

  const handleAuth = async () => {
    if (setupMode) {
      if (!setupPassword || setupPassword.length < 4) {
        showToast('Password must be at least 4 characters', 'error')
        return
      }
      if (setupPassword !== setupConfirm) {
        showToast('Passwords do not match', 'error')
        return
      }
      await setPassword(setupPassword)
      setAuthenticated(true)
      setSetupMode(false)
      showToast('Password set successfully!')
      return
    }

    const ok = await verifyPassword(password)
    if (ok) {
      setAuthenticated(true)
      setPassword('')
    } else {
      showToast('Incorrect password', 'error')
      setPassword('')
    }
  }

  const handleSave = () => {
    onSave(formData)
    showToast('Changes saved successfully!')
  }

  const handleReset = () => {
    if (window.confirm('Reset all data to defaults? This will also remove your admin password.')) {
      localStorage.removeItem(AUTH_KEY)
      resetData()
      window.location.reload()
    }
  }

  const addMenuItem = () => {
    if (!newItem.name) {
      showToast('Item name is required', 'error')
      return
    }
    const item = {
      id: Date.now(),
      name: newItem.name,
      category: newItem.category,
      image: newItem.image || 'https://source.unsplash.com/800x600/?food',
      price: newItem.price ? parseFloat(newItem.price) : undefined,
      originalPrice: newItem.originalPrice ? parseFloat(newItem.originalPrice) : undefined,
      sizes: newItem.sizes
    }
    setFormData(prev => ({ ...prev, menu: [...prev.menu, item] }))
    setNewItem({ name: '', category: 'pizza', price: '', originalPrice: '', image: '', sizes: [] })
    showToast(`"${item.name}" added!`)
  }

  const removeMenuItem = (id) => {
    if (window.confirm('Remove this item?'))
      setFormData(prev => ({ ...prev, menu: prev.menu.filter(i => i.id !== id) }))
  }

  const updateRestaurant = (field, value) => {
    setFormData(prev => ({ ...prev, restaurant: { ...prev.restaurant, [field]: value } }))
  }

  const updateOffer = (field, value) => {
    setFormData(prev => ({ ...prev, todayOffer: { ...prev.todayOffer, [field]: value } }))
  }

  const updateOfferInList = (index, field, value) => {
    setFormData(prev => {
      const offers = [...(prev.offers || [])]
      if (!offers[index]) return prev
      offers[index] = { ...offers[index], [field]: value }
      return { ...prev, offers }
    })
  }

  const addOffer = () => {
    const offers = formData.offers || []
    setFormData({
      ...formData,
      offers: [...offers, {
        id: Date.now(),
        badge: 'New Offer',
        title: 'Special Deal',
        emoji: '🎉',
        deal: 'Amazing offer!',
        description: 'Check out this deal',
        buttonText: 'Order Now',
        enabled: true,
        popup: false
      }]
    })
  }

  const removeOffer = (index) => {
    if (!window.confirm('Remove this offer?')) return
    setFormData(prev => {
      const offers = [...(prev.offers || [])]
      offers.splice(index, 1)
      return { ...prev, offers }
    })
  }

  const updateSocial = (field, value) => {
    setFormData(prev => ({ ...prev, social: { ...prev.social, [field]: value } }))
  }

  const [dataUrlInput, setDataUrlInput] = useState(getDataUrl() || '')

  const handleSetDataUrl = () => {
    setDataUrl(dataUrlInput)
    showToast(dataUrlInput ? 'Data URL saved!' : 'Data URL removed.')
  }

  if (loading) return null

  if (!authenticated) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={onClose}>
        <div className="bg-white dark:bg-[#1a2e25] rounded-3xl p-8 max-w-sm w-full shadow-2xl" onClick={e => e.stopPropagation()}
          role="dialog" aria-modal="true" aria-label="Admin authentication">
          <h2 className="font-heading text-2xl font-bold text-center mb-6 text-secondary dark:text-white">
            {setupMode ? 'Set Admin Password' : 'Admin Access'}
          </h2>
          {setupMode ? (
            <>
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-4">
                No password set yet. Create one to protect the admin panel.
              </p>
              <input ref={loginInputRef} type="password" value={setupPassword} onChange={e => setSetupPassword(e.target.value)}
                placeholder="New password (min 4 chars)" aria-label="New password"
                onKeyDown={e => e.key === 'Enter' && handleAuth()}
                className="w-full px-5 py-3 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#0f231a] focus:outline-none focus:border-primary mb-3 text-center" />
              <input type="password" value={setupConfirm} onChange={e => setSetupConfirm(e.target.value)}
                placeholder="Confirm password" aria-label="Confirm password"
                onKeyDown={e => e.key === 'Enter' && handleAuth()}
                className="w-full px-5 py-3 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#0f231a] focus:outline-none focus:border-primary mb-4 text-center" />
              <div className="flex gap-3">
                <button onClick={handleAuth}
                  className="flex-1 py-3 bg-primary text-white font-bold rounded-full hover:bg-primary-dark transition-colors cursor-pointer">Set Password</button>
                <button onClick={onClose}
                  className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-bold rounded-full hover:bg-gray-300 transition-colors cursor-pointer">Cancel</button>
              </div>
            </>
          ) : (
            <>
              <input ref={loginInputRef} type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Enter password" aria-label="Admin password"
                onKeyDown={e => e.key === 'Enter' && handleAuth()}
                className="w-full px-5 py-3 rounded-full border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-[#0f231a] focus:outline-none focus:border-primary mb-4 text-center" />
              <div className="flex gap-3">
                <button onClick={handleAuth}
                  className="flex-1 py-3 bg-primary text-white font-bold rounded-full hover:bg-primary-dark transition-colors cursor-pointer">Login</button>
                <button onClick={onClose}
                  className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 font-bold rounded-full hover:bg-gray-300 transition-colors cursor-pointer">Cancel</button>
              </div>
            </>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex bg-black/60 backdrop-blur-sm" ref={panelRef}
      role="dialog" aria-modal="true" aria-label="Admin panel">
      <div className="flex-1 overflow-y-auto bg-white dark:bg-[#0f231a] m-4 rounded-3xl shadow-2xl max-w-4xl mx-auto" onClick={e => e.stopPropagation()}>
        <div className="sticky top-0 z-10 bg-white dark:bg-[#0f231a] rounded-t-3xl border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between p-4">
            <h2 className="font-heading text-xl font-bold text-secondary dark:text-white">⚙️ Admin Panel</h2>
            <div className="flex gap-2">
              <button onClick={handleSave}
                className="flex items-center gap-1.5 px-4 py-2 bg-primary text-white rounded-full text-sm font-bold hover:bg-primary-dark transition-colors cursor-pointer">
                <Save className="w-4 h-4" aria-hidden="true" /> Save
              </button>
              <button onClick={onClose}
                className="p-2 bg-gray-200 dark:bg-gray-700 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-300 transition-colors cursor-pointer"
                aria-label="Close admin panel">
                <XCircle className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="flex gap-2 px-4 pb-3 overflow-x-auto" role="tablist" aria-label="Admin sections">
            {[
              { id: 'menu', label: 'Menu' },
              { id: 'restaurant', label: 'Restaurant' },
              { id: 'offers', label: 'Offers' },
              { id: 'social', label: 'Social' },
              { id: 'publish', label: 'Publish' }
            ].map(t => (
              <button key={t.id} onClick={() => setTab(t.id)}
                role="tab"
                aria-selected={tab === t.id}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${tab === t.id ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300'}`}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4">
          {tab === 'menu' && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <h3 className="font-bold text-lg text-secondary dark:text-white">Menu Items ({formData.menu.length})</h3>
                <span className="text-xs text-gray-400">Click ✕ to remove</span>
              </div>
              <div className="space-y-2 mb-6 max-h-96 overflow-y-auto">
                {formData.menu.map(item => (
                  <div key={item.id} className="flex items-center justify-between bg-gray-50 dark:bg-[#1a2e25] rounded-xl p-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-gray-200 dark:bg-gray-700 flex-shrink-0 overflow-hidden">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" onError={e => e.target.style.display = 'none'} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-medium text-sm truncate">{item.name}</p>
                        <p className="text-xs text-gray-400">{item.category}{item.sizes?.length ? ` (${item.sizes.length} sizes)` : item.price ? ` ৳${item.price}` : ''}{item.originalPrice ? ` (was ৳${item.originalPrice})` : ''}</p>
                      </div>
                    </div>
                    <button onClick={() => removeMenuItem(item.id)}
                      className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-full text-red-500 cursor-pointer flex-shrink-0"
                      aria-label={`Remove ${item.name}`}>
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="bg-gray-50 dark:bg-[#1a2e25] rounded-2xl p-4">
                <h4 className="font-bold text-sm mb-3 text-secondary dark:text-white">Add New Item</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="col-span-2">
                    <label htmlFor="new-item-name" className="sr-only">Item name</label>
                    <input id="new-item-name" value={newItem.name} onChange={e => setNewItem(p => ({ ...p, name: e.target.value }))}
                      placeholder="Item name" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0f231a] text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label htmlFor="new-item-category" className="sr-only">Category</label>
                    <select id="new-item-category" value={newItem.category} onChange={e => setNewItem(p => ({ ...p, category: e.target.value }))}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0f231a] text-sm focus:outline-none focus:border-primary">
                      {data.categories.filter(c => c.id !== 'all').map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="new-item-price" className="sr-only">Price</label>
                    <input id="new-item-price" value={newItem.price} onChange={e => setNewItem(p => ({ ...p, price: e.target.value }))}
                      placeholder="Price (৳)" type="number" step="0.01" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0f231a] text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label htmlFor="new-item-originalprice" className="sr-only">Original Price</label>
                    <input id="new-item-originalprice" value={newItem.originalPrice} onChange={e => setNewItem(p => ({ ...p, originalPrice: e.target.value }))}
                      placeholder="Original price (৳)" type="number" step="0.01" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0f231a] text-sm focus:outline-none focus:border-primary" />
                  </div>
                  <div className="col-span-2">
                    <label htmlFor="new-item-image" className="sr-only">Image URL</label>
                    <input id="new-item-image" value={newItem.image} onChange={e => setNewItem(p => ({ ...p, image: e.target.value }))}
                      placeholder="Image URL" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0f231a] text-sm focus:outline-none focus:border-primary" />
                  </div>
                </div>
                <button onClick={addMenuItem}
                  className="mt-3 w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-colors cursor-pointer">
                  + Add Item
                </button>
              </div>
            </div>
          )}

          {tab === 'restaurant' && (
            <div className="space-y-4">
              <h3 className="font-bold text-lg text-secondary dark:text-white">Restaurant Info</h3>
              {[
                { label: 'Name', field: 'name', value: formData.restaurant.name },
                { label: 'Tagline', field: 'tagline', value: formData.restaurant.tagline },
                { label: 'Subtitle', field: 'subtitle', value: formData.restaurant.subtitle },
                { label: 'Phone', field: 'phone', value: formData.restaurant.phone },
                { label: 'Hours', field: 'hours', value: formData.restaurant.hours },
                { label: 'Location', field: 'location', value: formData.restaurant.location },
              ].map(item => (
                <div key={item.field}>
                  <label htmlFor={`rest-${item.field}`} className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{item.label}</label>
                  <input id={`rest-${item.field}`} value={item.value} onChange={e => updateRestaurant(item.field, e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a2e25] text-sm focus:outline-none focus:border-primary" />
                </div>
              ))}
            </div>
          )}

          {tab === 'offers' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg text-secondary dark:text-white">
                  Offers ({formData.offers?.length || 0})
                </h3>
                <button onClick={addOffer}
                  className="px-4 py-2 bg-primary text-white rounded-full text-sm font-bold hover:bg-primary-dark transition-colors cursor-pointer">
                  + Add Offer
                </button>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Manage multiple offers. Only enabled offers with <strong>popup</strong> checked will show on entry.
              </p>
              {(formData.offers || []).map((offer, i) => (
                <div key={offer.id || i} className="bg-gray-50 dark:bg-[#1a2e25] rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-secondary dark:text-white">{offer.title || `Offer ${i + 1}`}</span>
                    <button onClick={() => removeOffer(i)}
                      className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-full text-red-500 cursor-pointer"
                      aria-label={`Remove offer ${i + 1}`}>
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <label htmlFor={`offer-${i}-enabled`} className="text-xs font-medium text-gray-600 dark:text-gray-400">Enabled</label>
                      <button id={`offer-${i}-enabled`} onClick={() => updateOfferInList(i, 'enabled', !offer.enabled)}
                        role="switch" aria-checked={offer.enabled}
                        className={`relative w-10 h-5 rounded-full transition-colors ${offer.enabled ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}`}>
                        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${offer.enabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <label htmlFor={`offer-${i}-popup`} className="text-xs font-medium text-gray-600 dark:text-gray-400">Popup</label>
                      <button id={`offer-${i}-popup`} onClick={() => updateOfferInList(i, 'popup', !offer.popup)}
                        role="switch" aria-checked={offer.popup}
                        className={`relative w-10 h-5 rounded-full transition-colors ${offer.popup ? 'bg-accent' : 'bg-gray-300 dark:bg-gray-600'}`}>
                        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${offer.popup ? 'translate-x-5' : 'translate-x-0.5'}`} />
                      </button>
                    </div>
                  </div>
                  {[
                    { label: 'Badge', field: 'badge', value: offer.badge },
                    { label: 'Title', field: 'title', value: offer.title },
                    { label: 'Emoji', field: 'emoji', value: offer.emoji },
                    { label: 'Deal', field: 'deal', value: offer.deal },
                    { label: 'Description', field: 'description', value: offer.description },
                    { label: 'Button Text', field: 'buttonText', value: offer.buttonText },
                  ].map(f => (
                    <div key={f.field}>
                      <label htmlFor={`offer-${i}-${f.field}`} className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{f.label}</label>
                      <input id={`offer-${i}-${f.field}`} value={f.value} onChange={e => updateOfferInList(i, f.field, e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#0f231a] text-sm focus:outline-none focus:border-primary" />
                    </div>
                  ))}
                </div>
              ))}
              {(!formData.offers || formData.offers.length === 0) && (
                <div className="text-center py-10 text-gray-400 dark:text-gray-500">
                  <p className="text-sm">No offers yet. Click "Add Offer" to create one.</p>
                </div>
              )}
            </div>
          )}

          {tab === 'social' && (
            <div className="space-y-4">
              <h3 className="font-bold text-lg text-secondary dark:text-white">Social Links</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Edit your restaurant's social media links. These appear in the footer.</p>
              {[
                { label: 'Facebook URL', field: 'facebook', value: formData.social?.facebook || '' },
                { label: 'Instagram URL', field: 'instagram', value: formData.social?.instagram || '' },
                { label: 'Twitter URL', field: 'twitter', value: formData.social?.twitter || '' },
              ].map(item => (
                <div key={item.field}>
                  <label htmlFor={`social-${item.field}`} className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{item.label}</label>
                  <input id={`social-${item.field}`} value={item.value} onChange={e => updateSocial(item.field, e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a2e25] text-sm focus:outline-none focus:border-primary" />
                </div>
              ))}
            </div>
          )}

          {tab === 'publish' && (
            <div className="space-y-5">
              <h3 className="font-bold text-lg text-secondary dark:text-white">📤 Publish Changes</h3>

              <div className="bg-primary/10 rounded-2xl p-5 space-y-4">
                <h4 className="font-bold text-sm text-secondary dark:text-white">Step 1: Download your data</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Click the button below to download all your menu, offers, and settings as a JSON file.
                </p>
                <button onClick={() => exportDataAsJson(formData)}
                  className="w-full py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-colors cursor-pointer flex items-center justify-center gap-2">
                  <ExternalLink className="w-4 h-4" aria-hidden="true" /> Download Data as JSON
                </button>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-5 space-y-4">
                <h4 className="font-bold text-sm text-secondary dark:text-white">Step 2: Upload the file</h4>
                <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                  <p>Upload the downloaded <code className="bg-gray-200 dark:bg-gray-700 px-1.5 py-0.5 rounded text-xs">menu-data.json</code> file to any free file hosting service:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li><strong>Netlify Drop</strong> — Go to <span className="text-primary font-medium">drop.netlify.app</span>, drag & drop a folder with the JSON file</li>
                    <li><strong>GitHub</strong> — Upload to any repo, copy the raw URL</li>
                    <li><strong>JSONBin</strong> — Go to <span className="text-primary font-medium">jsonbin.io</span>, paste JSON, copy the share URL</li>
                  </ul>
                </div>
              </div>

              <div className="bg-accent/20 rounded-2xl p-5 space-y-4">
                <h4 className="font-bold text-sm text-secondary dark:text-white">Step 3: Paste the URL here</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Paste the public URL of your uploaded JSON file. All customers will fetch data from this address.
                </p>
                <label htmlFor="data-url-input" className="sr-only">Data URL</label>
                <input id="data-url-input" value={dataUrlInput} onChange={e => setDataUrlInput(e.target.value)}
                  placeholder="https://example.com/menu-data.json"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a2e25] text-sm focus:outline-none focus:border-primary" />
                <button onClick={handleSetDataUrl}
                  className="w-full py-3 bg-secondary text-white font-bold rounded-xl hover:bg-[#1a2e25] transition-colors cursor-pointer">
                  {dataUrlInput ? 'Save Data URL' : 'Remove Data URL'}
                </button>
                {getDataUrl() && (
                  <p className="text-xs text-primary font-medium">
                    ✅ Current data URL: <span className="font-mono break-all">{getDataUrl()}</span>
                  </p>
                )}
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-2xl p-5">
                <h4 className="font-bold text-sm text-secondary dark:text-white mb-2">🔄 How it works</h4>
                <ol className="text-sm text-gray-600 dark:text-gray-400 list-decimal pl-5 space-y-1">
                  <li>Edit your menu/offers/social in the tabs above</li>
                  <li>Come here and <strong>Download Data as JSON</strong></li>
                  <li>Upload the file to any free host (Netlify Drop, GitHub, etc.)</li>
                  <li>Paste the public URL above and click <strong>Save Data URL</strong></li>
                  <li>All customers will now see the updated data instantly — no rebuild needed!</li>
                  <li>For future updates: just edit, download, and re-upload the file to the same URL</li>
                </ol>
              </div>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
            <button onClick={handleReset}
              className="w-full py-3 bg-red-500/10 text-red-600 font-bold rounded-xl hover:bg-red-500/20 transition-colors cursor-pointer text-sm">
              Reset All Data to Defaults
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
