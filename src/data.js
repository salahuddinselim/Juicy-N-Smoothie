// Real, verified Unsplash CDN photo IDs (source.unsplash.com's old
// keyword-search redirect API was discontinued and now fails in browsers).
const img = (id) => `https://images.unsplash.com/photo-${id}?w=800&q=80&auto=format&fit=crop`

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
  offers: [
    {
      id: 'offer-1',
      enabled: true,
      badge: "Today's Special",
      title: "Special Offer",
      emoji: "🍕+🍋",
      deal: "Buy 1 Pizza Get 1 Lemonade Free!",
      description: "Valid for all pizza varieties. Refreshing lemonade included!",
      buttonText: "Limited Time Offer",
      popup: true
    },
    {
      id: 'offer-2',
      enabled: true,
      badge: "Weekly Deal",
      title: "Weekend Special",
      emoji: "🍔🍟🥤",
      deal: "Burger Combo at 199 Only!",
      description: "Get a chicken burger + crispy fries + chilled drink for just 199tk! Available every Friday & Saturday.",
      buttonText: "Grab This Deal",
      popup: true
    },
    {
      id: 'offer-3',
      enabled: false,
      badge: "Happy Hour",
      title: "Evening Delight",
      emoji: "☕🍩",
      deal: "Buy 1 Coffee Get 1 Donut Free",
      description: "Every evening 4PM to 6PM. Perfect break for your workday!",
      buttonText: "Coming Soon",
      popup: false
    }
  ],
  categories: [
    { id: "all", name: "All", icon: "🍽️" },
    { id: "pizza", name: "Pizza", icon: "🍕" },
    { id: "fried-items", name: "Fried", icon: "🍗" },
    { id: "pasta", name: "Pasta", icon: "🍝" },
    { id: "momo", name: "Momo", icon: "🥟" },
    { id: "platters", name: "Platters", icon: "🍱" },
    { id: "breakfast", name: "Breakfast", icon: "🌅" },
    { id: "singara", name: "Singara", icon: "🥐" },
    { id: "fuska", name: "Fuska", icon: "🫓" },
    { id: "sandwiches", name: "Sandwiches", icon: "🥪" },
    { id: "ramen", name: "Ramen", icon: "🍜" }
  ],
  menu: [
    // === PIZZA ===
    { id: 1, name: "Basic Pizza", category: "pizza", sizes: [{ size: '9"', price: 300 }, { size: '12"', price: 420 }, { size: '14"', price: 550 }], image: img('1513104890138-7c749659a591'), ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella cheese", "Oregano"] },
    { id: 2, name: "Chicken Pizza", category: "pizza", sizes: [{ size: '9"', price: 300, originalPrice: 350 }, { size: '12"', price: 420 }, { size: '14"', price: 550 }], image: img('1513104890138-7c749659a591'), ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella cheese", "Grilled chicken", "Bell peppers"] },
    { id: 3, name: "Beef Pizza", category: "pizza", sizes: [{ size: '9"', price: 320 }, { size: '12"', price: 440 }, { size: '14"', price: 580 }], image: img('1513104890138-7c749659a591'), ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella cheese", "Seasoned beef", "Onion"] },
    { id: 4, name: "Margarita Pizza", category: "pizza", sizes: [{ size: '9"', price: 300 }, { size: '12"', price: 440 }, { size: '14"', price: 550 }], image: img('1513104890138-7c749659a591'), ingredients: ["Pizza dough", "Tomato sauce", "Fresh mozzarella", "Basil", "Olive oil"] },
    { id: 5, name: "Mushroom Lovers Pizza", category: "pizza", sizes: [{ size: '9"', price: 350 }, { size: '12"', price: 440 }, { size: '14"', price: 550 }], image: img('1513104890138-7c749659a591'), ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella cheese", "Mushroom", "Garlic"] },
    { id: 6, name: "Special Pizza Loaded (1)", category: "pizza", sizes: [{ size: '9"', price: 300 }, { size: '12"', price: 420 }, { size: '14"', price: 550 }], image: img('1513104890138-7c749659a591'), ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella cheese", "Chicken", "Beef", "Capsicum", "Onion"] },
    { id: 7, name: "Special Pizza Loaded (2)", category: "pizza", sizes: [{ size: '9"', price: 360 }, { size: '12"', price: 460 }, { size: '14"', price: 720 }], image: img('1513104890138-7c749659a591'), ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella cheese", "Chicken", "Beef", "Sweet corn", "Jalapeno"] },
    { id: 8, name: "BBQ Blast Pizza", category: "pizza", sizes: [{ size: '9"', price: 380 }, { size: '12"', price: 499 }, { size: '14"', price: 749 }], image: img('1513104890138-7c749659a591'), ingredients: ["Pizza dough", "BBQ sauce", "Mozzarella cheese", "Grilled chicken", "Red onion"] },
    { id: 9, name: "Mexican Hot Pizza", category: "pizza", sizes: [{ size: '9"', price: 399 }, { size: '12"', price: 519 }, { size: '14"', price: 799 }], image: img('1513104890138-7c749659a591'), ingredients: ["Pizza dough", "Spicy tomato sauce", "Mozzarella cheese", "Jalapeno", "Chicken", "Capsicum"] },
    { id: 10, name: "Four Season Pizza", category: "pizza", sizes: [{ size: '9"', price: 439 }, { size: '12"', price: 579 }, { size: '14"', price: 849 }], image: img('1513104890138-7c749659a591'), ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella cheese", "Mushroom", "Olives", "Ham", "Artichoke"] },
    { id: 11, name: "Meat Lovers Pizza", category: "pizza", sizes: [{ size: '9"', price: 399 }, { size: '12"', price: 549 }, { size: '14"', price: 810 }], image: img('1513104890138-7c749659a591'), ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella cheese", "Beef", "Chicken", "Pepperoni"] },
    { id: 12, name: "Ultimate Pepperoni Pizza", category: "pizza", sizes: [{ size: '9"', price: 400 }, { size: '12"', price: 550 }, { size: '14"', price: 800 }], image: img('1513104890138-7c749659a591'), ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella cheese", "Pepperoni", "Oregano"] },
    { id: 13, name: "Single Slice Pizza", category: "pizza", sizes: [], price: 50, originalPrice: 70, image: img('1513104890138-7c749659a591'), ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella cheese"] },

    // === FRIED ITEMS ===
    { id: 14, name: "Fried Chicken (1pc Classic/BBQ)", category: "fried-items", price: 150, image: img('1626645738196-c2a7c87a8f58'), ingredients: ["Chicken leg piece", "Signature spice blend", "Crispy batter"] },
    { id: 15, name: "Hot Wings (4pcs)", category: "fried-items", price: 120, image: img('1608039755401-742074f0548d'), ingredients: ["Chicken wings", "Hot sauce", "Butter", "Crispy coating"] },
    { id: 16, name: "BBQ Sweet & Sour Wings (4pcs)", category: "fried-items", price: 160, image: img('1608039755401-742074f0548d'), ingredients: ["Chicken wings", "BBQ sauce", "Sweet & sour glaze"] },
    { id: 17, name: "Chicken Strips (6pcs)", category: "fried-items", price: 160, image: img('1626645738196-c2a7c87a8f58'), ingredients: ["Chicken breast strips", "Crispy batter", "House seasoning"] },

    // === PASTA ===
    { id: 18, name: "Oven Baked Pasta", category: "pasta", price: 150, image: img('1551183053-bf91a1d81141'), ingredients: ["Penne pasta", "Tomato sauce", "Mozzarella cheese", "Chicken", "Herbs"] },
    { id: 19, name: "Spicy Pasta", category: "pasta", price: 130, image: img('1621996346565-e3dbc646d9a9'), ingredients: ["Penne pasta", "Spicy red sauce", "Chili flakes", "Garlic"] },
    { id: 20, name: "Chicken Naga Spaghetti", category: "pasta", price: 160, image: img('1551183053-bf91a1d81141'), ingredients: ["Spaghetti", "Naga chili sauce", "Grilled chicken", "Garlic"] },
    { id: 21, name: "Chicken Mushroom Creamy Spaghetti", category: "pasta", price: 180, image: img('1621996346565-e3dbc646d9a9'), ingredients: ["Spaghetti", "Cream sauce", "Chicken", "Mushroom", "Parmesan"] },

    // === MOMO ===
    { id: 22, name: "Chicken Steam Momo (5pcs)", category: "momo", price: 120, image: img('1496116218417-1a781b1c416c'), ingredients: ["Dumpling wrapper", "Minced chicken filling", "Ginger", "Garlic", "Momo chutney"] },
    { id: 23, name: "Chicken Fried Momo (5pcs)", category: "momo", price: 130, image: img('1496116218417-1a781b1c416c'), ingredients: ["Dumpling wrapper", "Minced chicken filling", "Deep fried", "Momo chutney"] },

    // === PLATTERS & SET MEAL ===
    { id: 24, name: "Chicken & Veggie Rice Bowl", category: "platters", price: 130, image: img('1512058564366-18510be2db19'), ingredients: ["Steamed rice", "Grilled chicken", "Mixed vegetables", "House sauce"] },
    { id: 25, name: "Fried Chicken Rice Bowl", category: "platters", price: 150, image: img('1512058564366-18510be2db19'), ingredients: ["Steamed rice", "Fried chicken", "Gravy", "Vegetables"] },
    { id: 26, name: "Sweet & Sour Wings Rice Bowl", category: "platters", price: 120, image: img('1512058564366-18510be2db19'), ingredients: ["Steamed rice", "Sweet & sour chicken wings", "Vegetables"] },
    { id: 27, name: "Luchi + Alu Dum + Dal + Vegetable + Special Chutney", category: "platters", price: 120, image: img('1585937421612-70a008356fbe'), ingredients: ["Luchi (fried flatbread)", "Potato curry", "Lentil dal", "Mixed vegetables", "Special chutney"] },

    // === ALL DAY BREAKFAST ===
    { id: 28, name: "Alu Dum", category: "breakfast", price: 30, image: img('1631292784640-2b24be784d5d'), ingredients: ["Potatoes", "Onion", "Tomato", "Spices"] },
    { id: 29, name: "Mixed Vegetables", category: "breakfast", price: 20, image: img('1585937421612-70a008356fbe'), ingredients: ["Seasonal vegetables", "Onion", "Spices"] },
    { id: 30, name: "Dal", category: "breakfast", price: 25, image: img('1546833999-b9f581a1996d'), ingredients: ["Lentils", "Onion", "Garlic", "Turmeric", "Cumin"] },
    { id: 31, name: "Egg Cheese Parata", category: "breakfast", price: 90, image: img('1565557623262-b51c2513a641'), ingredients: ["Flatbread", "Egg", "Cheese"] },
    { id: 32, name: "Alu Parata", category: "breakfast", price: 30, image: img('1565557623262-b51c2513a641'), ingredients: ["Flatbread", "Spiced mashed potato"] },
    { id: 33, name: "Plain Parata", category: "breakfast", price: 10, image: img('1565557623262-b51c2513a641'), ingredients: ["Flatbread", "Ghee"] },
    { id: 34, name: "Luchi", category: "breakfast", price: 10, image: img('1565557623262-b51c2513a641'), ingredients: ["Fried flatbread", "Wheat flour"] },
    { id: 35, name: "Cheese Omelette", category: "breakfast", price: 70, image: img('1600891964092-4316c288032e'), ingredients: ["Eggs", "Cheese", "Onion", "Green chili"] },
    { id: 36, name: "Plain Omelette", category: "breakfast", price: 40, image: img('1600891964092-4316c288032e'), ingredients: ["Eggs", "Onion", "Green chili"] },
    { id: 37, name: "Bread 2pcs + Sausage + Egg", category: "breakfast", price: 100, image: img('1533089860892-a7c6f0a88666'), ingredients: ["Bread", "Sausage", "Fried egg"] },

    // === SINGARA ===
    { id: 38, name: "Hotten Naughty (Naga) 3pcs", category: "singara", price: 45, image: img('1601050690597-df0568f70950'), ingredients: ["Samosa pastry", "Spiced potato filling", "Naga chili"] },
    { id: 39, name: "Madani Veggie 3pcs", category: "singara", price: 40, image: img('1601050690597-df0568f70950'), ingredients: ["Samosa pastry", "Mixed vegetable filling"] },
    { id: 40, name: "Sir Koliza (Beef) 3pcs", category: "singara", price: 40, image: img('1601050690597-df0568f70950'), ingredients: ["Samosa pastry", "Minced beef filling", "Spices"] },
    { id: 41, name: "Lovely Koliza Chicken 1pc", category: "singara", price: 30, image: img('1601050690597-df0568f70950'), ingredients: ["Samosa pastry", "Minced chicken filling", "Spices"] },
    { id: 42, name: "Chicken Mayo 1pc", category: "singara", price: 50, image: img('1601050690597-df0568f70950'), ingredients: ["Pastry roll", "Chicken", "Mayonnaise"] },
    { id: 43, name: "Cheesy Chik 1pc", category: "singara", price: 60, image: img('1601050690597-df0568f70950'), ingredients: ["Pastry roll", "Chicken", "Melted cheese"] },
    { id: 44, name: "Mr. Bolonese 1pc", category: "singara", price: 60, image: img('1601050690597-df0568f70950'), ingredients: ["Pastry roll", "Bolognese-style beef filling"] },
    { id: 45, name: "Chicken Naga Singara", category: "singara", price: 40, image: img('1601050690597-df0568f70950'), ingredients: ["Samosa pastry", "Chicken filling", "Naga chili"] },
    { id: 46, name: "Extra Dip Mayo/Garlic Mayo", category: "singara", price: 15, image: img('1601050690597-df0568f70950'), ingredients: ["Mayonnaise", "Garlic", "House spices"] },
    { id: 47, name: "Naga Sauce", category: "singara", price: 20, image: img('1601050690597-df0568f70950'), ingredients: ["Naga chili", "Vinegar", "Garlic"] },

    // === FUSKA / CHOTPOTI ===
    { id: 48, name: "Regular Fuska", category: "fuska", price: 70, image: img('1606491956689-2ea866880c84'), ingredients: ["Crispy hollow shell", "Spiced mashed potato", "Tamarind water"] },
    { id: 49, name: "Special Naga Fuska", category: "fuska", price: 80, image: img('1606491956689-2ea866880c84'), ingredients: ["Crispy hollow shell", "Spiced potato", "Naga chili tamarind water"] },
    { id: 50, name: "Doi Fuska", category: "fuska", price: 120, image: img('1606491956689-2ea866880c84'), ingredients: ["Crispy hollow shell", "Spiced potato", "Sweet yogurt", "Tamarind"] },
    { id: 51, name: "Chotpoti", category: "fuska", price: 60, image: img('1606491956689-2ea866880c84'), ingredients: ["White peas", "Potato", "Tamarind sauce", "Boiled egg", "Onion"] },
    { id: 52, name: "Special Naga Chotpoti", category: "fuska", price: 70, image: img('1606491956689-2ea866880c84'), ingredients: ["White peas", "Potato", "Naga chili", "Tamarind sauce", "Boiled egg"] },

    // === SANDWICHES & BURGERS ===
    { id: 53, name: "Chicken Sandwich", category: "sandwiches", price: 90, image: img('1528735602780-2552fd46c7af'), ingredients: ["Bread", "Grilled chicken", "Lettuce", "Mayonnaise"] },
    { id: 54, name: "Egg Sandwich", category: "sandwiches", price: 70, image: img('1528735602780-2552fd46c7af'), ingredients: ["Bread", "Boiled egg", "Mayonnaise", "Lettuce"] },
    { id: 55, name: "Chicken Egg Club", category: "sandwiches", price: 160, image: img('1567234669003-dce7a7a88821'), ingredients: ["Bread", "Chicken", "Egg", "Lettuce", "Mayonnaise"] },
    { id: 56, name: "Chicken Cheese Burger", category: "sandwiches", price: 120, originalPrice: 160, image: img('1550547660-d9450f859349'), ingredients: ["Burger bun", "Chicken patty", "Cheese", "Lettuce", "Mayonnaise"] },
    { id: 57, name: "Chicken Mayo Burger", category: "sandwiches", price: 150, originalPrice: 190, image: img('1568901346375-23c9450c58cd'), ingredients: ["Burger bun", "Chicken patty", "Mayonnaise", "Lettuce"] },
    { id: 58, name: "Chicken Shawarma", category: "sandwiches", price: 120, image: img('1571091718767-18b5b1457add'), ingredients: ["Flatbread wrap", "Marinated chicken", "Garlic sauce", "Pickles", "Salad"] },

    // === RAMEN & CHOWMEIN ===
    { id: 59, name: "Chicken Ramen", category: "ramen", price: 150, image: img('1557872943-16a5ac26437e'), ingredients: ["Noodles", "Chicken broth", "Grilled chicken", "Boiled egg", "Spring onion"] },
    { id: 60, name: "Sausage Ramen", category: "ramen", price: 120, image: img('1557872943-16a5ac26437e'), ingredients: ["Noodles", "Broth", "Sausage", "Boiled egg", "Spring onion"] },
    { id: 61, name: "Mixed Chowmein", category: "ramen", price: 90, image: img('1585032226651-759b368d7246'), ingredients: ["Noodles", "Mixed vegetables", "Chicken", "Egg", "Soy sauce"] }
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

export function getData() {
  try {
    const stored = localStorage.getItem('jns_data')
    if (stored) {
      const parsed = JSON.parse(stored)
      return { ...defaultData, ...parsed, menu: parsed.menu || defaultData.menu, categories: parsed.categories || defaultData.categories }
    }
  } catch (e) { /* ignore */ }
  return defaultData
}

export default defaultData
