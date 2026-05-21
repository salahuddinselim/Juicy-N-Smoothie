const defaultData = {
  restaurant: {
    name: "Juicy n Smoothie",
    tagline: "Fresh Taste, Smooth Experience",
    subtitle: "Scan. Explore. Enjoy.",
    phone: "+880 1234-567890",
    hours: "10AM - 10PM",
    location: "Dhaka, Bangladesh"
  },
  todayOffer: {
    enabled: true,
    badge: "Today's Special",
    title: "Special Offer",
    emoji: "🍕+🍋",
    deal: "Buy 1 Pizza Get 1 Lemonade Free!",
    description: "Valid for all pizza varieties. Refreshing lemonade included!",
    buttonText: "Limited Time Offer"
  },
  categories: [
    { id: "all", name: "All", icon: "🍽️" },
    { id: "cha-coffee-juice", name: "Cha-Coffee, Juice", icon: "☕" },
    { id: "fast-food", name: "Fast Food", icon: "🍔" },
    { id: "bangla-vat", name: "Bangla Vat+bhorta+vaji", icon: "🍛" }
  ],
  menu: [
    // === Cha-Coffee, Juice ===
    { id: 101, name: "Cha (Tea)", category: "cha-coffee-juice", sizes: [{ size: "Regular", price: 15 }, { size: "Large", price: 25 }], image: "https://source.unsplash.com/800x600/?tea" },
    { id: 102, name: "Coffee", category: "cha-coffee-juice", sizes: [{ size: "Regular", price: 30 }, { size: "Large", price: 50 }], image: "https://source.unsplash.com/800x600/?coffee" },
    { id: 103, name: "Cold Coffee", category: "cha-coffee-juice", price: 60, image: "https://source.unsplash.com/800x600/?cold-coffee" },
    { id: 104, name: "Lemon Juice", category: "cha-coffee-juice", price: 40, image: "https://source.unsplash.com/800x600/?lemon-juice" },
    { id: 105, name: "Orange Juice", category: "cha-coffee-juice", price: 50, image: "https://source.unsplash.com/800x600/?orange-juice" },
    { id: 106, name: "Mango Juice", category: "cha-coffee-juice", price: 50, image: "https://source.unsplash.com/800x600/?mango-juice" },
    { id: 107, name: "Mixed Fruit Juice", category: "cha-coffee-juice", price: 60, image: "https://source.unsplash.com/800x600/?fruit-juice" },
    { id: 108, name: "Smoothie", category: "cha-coffee-juice", sizes: [{ size: "Regular", price: 80 }, { size: "Large", price: 120 }], image: "https://source.unsplash.com/800x600/?smoothie" },

    // === Fast Food ===
    { id: 1, name: "Basic Pizza", category: "fast-food", sizes: [{ size: '9"', price: 300 }, { size: '12"', price: 420 }, { size: '14"', price: 550 }], image: "https://source.unsplash.com/800x600/?pizza" },
    { id: 2, name: "Chicken Pizza", category: "fast-food", sizes: [{ size: '9"', price: 300 }, { size: '12"', price: 420 }, { size: '14"', price: 550 }], image: "https://source.unsplash.com/800x600/?chicken-pizza" },
    { id: 3, name: "Beef Pizza", category: "fast-food", sizes: [{ size: '9"', price: 320 }, { size: '12"', price: 440 }, { size: '14"', price: 580 }], image: "https://source.unsplash.com/800x600/?beef-pizza" },
    { id: 4, name: "Margarita Pizza", category: "fast-food", sizes: [{ size: '9"', price: 300 }, { size: '12"', price: 440 }, { size: '14"', price: 550 }], image: "https://source.unsplash.com/800x600/?margherita-pizza" },
    { id: 13, name: "Single Slice Pizza", category: "fast-food", sizes: [], price: 50, image: "https://source.unsplash.com/800x600/?pizza-slice" },
    { id: 201, name: "Chicken Cheese Burger", category: "fast-food", price: 120, image: "https://source.unsplash.com/800x600/?cheeseburger" },
    { id: 202, name: "Chicken Mayo Burger", category: "fast-food", price: 150, image: "https://source.unsplash.com/800x600/?burger" },
    { id: 203, name: "Chicken Sandwich", category: "fast-food", price: 90, image: "https://source.unsplash.com/800x600/?chicken-sandwich" },
    { id: 204, name: "Egg Sandwich", category: "fast-food", price: 70, image: "https://source.unsplash.com/800x600/?egg-sandwich" },
    { id: 205, name: "Chicken Egg Club", category: "fast-food", price: 160, image: "https://source.unsplash.com/800x600/?club-sandwich" },
    { id: 206, name: "Chicken Shawarma", category: "fast-food", price: 120, image: "https://source.unsplash.com/800x600/?shawarma" },
    { id: 14, name: "Fried Chicken (1pc)", category: "fast-food", price: 150, image: "https://source.unsplash.com/800x600/?fried-chicken" },
    { id: 15, name: "Hot Wings (4pcs)", category: "fast-food", price: 120, image: "https://source.unsplash.com/800x600/?hot-wings" },
    { id: 17, name: "Chicken Strips (6pcs)", category: "fast-food", price: 160, image: "https://source.unsplash.com/800x600/?chicken-strips" },
    { id: 59, name: "Chicken Ramen", category: "fast-food", price: 150, image: "https://source.unsplash.com/800x600/?ramen" },
    { id: 60, name: "Sausage Ramen", category: "fast-food", price: 120, image: "https://source.unsplash.com/800x600/?ramen" },
    { id: 61, name: "Mixed Chowmein", category: "fast-food", price: 90, image: "https://source.unsplash.com/800x600/?chowmein" },
    { id: 18, name: "Oven Baked Pasta", category: "fast-food", price: 150, image: "https://source.unsplash.com/800x600/?baked-pasta" },
    { id: 19, name: "Spicy Pasta", category: "fast-food", price: 130, image: "https://source.unsplash.com/800x600/?spicy-pasta" },
    { id: 22, name: "Chicken Steam Momo (5pcs)", category: "fast-food", price: 120, image: "https://source.unsplash.com/800x600/?momo" },
    { id: 23, name: "Chicken Fried Momo (5pcs)", category: "fast-food", price: 130, image: "https://source.unsplash.com/800x600/?fried-momo" },

    // === Bangla Vat+bhorta+vaji ===
    { id: 27, name: "Luchi + Alu Dum + Dal + Vegetable + Chutney", category: "bangla-vat", price: 120, image: "https://source.unsplash.com/800x600/?bangladeshi-food" },
    { id: 34, name: "Luchi", category: "bangla-vat", price: 10, image: "https://source.unsplash.com/800x600/?luchi" },
    { id: 33, name: "Plain Parata", category: "bangla-vat", price: 10, image: "https://source.unsplash.com/800x600/?paratha" },
    { id: 32, name: "Alu Parata", category: "bangla-vat", price: 30, image: "https://source.unsplash.com/800x600/?paratha" },
    { id: 31, name: "Egg Cheese Parata", category: "bangla-vat", price: 90, image: "https://source.unsplash.com/800x600/?egg-paratha" },
    { id: 28, name: "Alu Dum", category: "bangla-vat", price: 30, image: "https://source.unsplash.com/800x600/?potato-curry" },
    { id: 29, name: "Mixed Vegetables", category: "bangla-vat", price: 20, image: "https://source.unsplash.com/800x600/?mixed-vegetables" },
    { id: 30, name: "Dal", category: "bangla-vat", price: 25, image: "https://source.unsplash.com/800x600/?dal" },
    { id: 35, name: "Cheese Omelette", category: "bangla-vat", price: 70, image: "https://source.unsplash.com/800x600/?omelette" },
    { id: 36, name: "Plain Omelette", category: "bangla-vat", price: 40, image: "https://source.unsplash.com/800x600/?omelette" },
    { id: 37, name: "Bread 2pcs + Sausage + Egg", category: "bangla-vat", price: 100, image: "https://source.unsplash.com/800x600/?breakfast" },
    { id: 24, name: "Chicken & Veggie Rice Bowl", category: "bangla-vat", price: 130, image: "https://source.unsplash.com/800x600/?rice-bowl" },
    { id: 25, name: "Fried Chicken Rice Bowl", category: "bangla-vat", price: 150, image: "https://source.unsplash.com/800x600/?fried-rice" },
    { id: 38, name: "Hotten Naughty (Naga) 3pcs", category: "bangla-vat", price: 45, image: "https://source.unsplash.com/800x600/?singara" },
    { id: 39, name: "Madani Veggie 3pcs", category: "bangla-vat", price: 40, image: "https://source.unsplash.com/800x600/?vegetable-samosa" },
    { id: 40, name: "Sir Koliza (Beef) 3pcs", category: "bangla-vat", price: 40, image: "https://source.unsplash.com/800x600/?beef-samosa" },
    { id: 41, name: "Lovely Koliza Chicken 1pc", category: "bangla-vat", price: 30, image: "https://source.unsplash.com/800x600/?chicken-samosa" },
    { id: 42, name: "Chicken Mayo 1pc", category: "bangla-vat", price: 50, image: "https://source.unsplash.com/800x600/?chicken-roll" },
    { id: 48, name: "Regular Fuska", category: "bangla-vat", price: 70, image: "https://source.unsplash.com/800x600/?fuchka" },
    { id: 49, name: "Special Naga Fuska", category: "bangla-vat", price: 80, image: "https://source.unsplash.com/800x600/?fuchka" },
    { id: 50, name: "Doi Fuska", category: "bangla-vat", price: 120, image: "https://source.unsplash.com/800x600/?doi-fuchka" },
    { id: 51, name: "Chotpoti", category: "bangla-vat", price: 60, image: "https://source.unsplash.com/800x600/?chotpoti" },
    { id: 52, name: "Special Naga Chotpoti", category: "bangla-vat", price: 70, image: "https://source.unsplash.com/800x600/?chotpoti" },
    { id: 46, name: "Extra Dip Mayo/Garlic Mayo", category: "bangla-vat", price: 15, image: "https://source.unsplash.com/800x600/?sauce" },
    { id: 47, name: "Naga Sauce", category: "bangla-vat", price: 20, image: "https://source.unsplash.com/800x600/?hot-sauce" }
  ],
  social: {
    facebook: "https://facebook.com/JuicyNSmoothie",
    instagram: "https://instagram.com/juicy_nsmoothie",
    twitter: "https://twitter.com/juicynsmoothie"
  },
  sabrware: {
    name: "SabrWare",
    tagline: "Protected by SabrWare",
    website: "https://sabrware.com"
  },
  developer: {
    linkedin: "https://www.linkedin.com/in/salah-uddin-selim-167464257?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    instagram: "https://www.instagram.com/selimsalahuddin/"
  }
}

const DATA_URL_KEY = 'jns_data_url'

const DATA_VERSION = 2

export function getData() {
  try {
    const stored = localStorage.getItem('jns_data')
    if (stored) {
      const parsed = JSON.parse(stored)
      if (parsed._version !== DATA_VERSION) {
        localStorage.removeItem('jns_data')
        return defaultData
      }
      return {
        ...defaultData,
        ...parsed,
        menu: parsed.menu || defaultData.menu,
        categories: parsed.categories || defaultData.categories
      }
    }
  } catch (e) { /* ignore */ }
  return defaultData
}

export function saveData(data) {
  try {
    localStorage.setItem('jns_data', JSON.stringify({ ...data, _version: DATA_VERSION }))
    return true
  } catch (e) { return false }
}

export function resetData() {
  localStorage.removeItem('jns_data')
  localStorage.removeItem(DATA_URL_KEY)
}

export function getDataUrl() {
  return localStorage.getItem(DATA_URL_KEY)
}

export function setDataUrl(url) {
  if (url) localStorage.setItem(DATA_URL_KEY, url)
  else localStorage.removeItem(DATA_URL_KEY)
}

export function exportDataAsJson(data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'menu-data.json'
  a.click()
  URL.revokeObjectURL(url)
}

export default defaultData
