// One-time migration: pushes the hardcoded content in src/data.js into Sanity
// as real documents, so the menu doesn't have to be retyped by hand.
//
// Usage:
//   SANITY_PROJECT_ID=xxxx SANITY_DATASET=production SANITY_API_TOKEN=sk... npm run migrate:sanity
//
// The token needs write access (create a token with "Editor" permissions
// under manage.sanity.io -> your project -> API -> Tokens).
// Safe to re-run: every document uses a deterministic _id, so re-running
// updates existing documents instead of duplicating them.

import { createClient } from '@sanity/client'
import defaultData from '../src/data.js'

const projectId = process.env.SANITY_PROJECT_ID
const dataset = process.env.SANITY_DATASET || 'production'
const token = process.env.SANITY_API_TOKEN

if (!projectId || !token) {
  console.error('Missing SANITY_PROJECT_ID or SANITY_API_TOKEN environment variables.')
  console.error('Example: SANITY_PROJECT_ID=xxxx SANITY_API_TOKEN=sk... npm run migrate:sanity')
  process.exit(1)
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: '2024-01-01',
  token,
  useCdn: false,
})

// Old data.js used price = current (possibly discounted) price and
// originalPrice = pre-discount price. The new Sanity schema flips that:
// price = regular price, discountPrice = temporary lower price, gated by
// discountEndsAt. Preserve any old discounts with a 30-day window so they
// don't just vanish on migration; edit the real end date in the Studio after.
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000

function migratePrice({ price, originalPrice }) {
  if (originalPrice && originalPrice > price) {
    return {
      price: originalPrice,
      discountPrice: price,
      discountEndsAt: new Date(Date.now() + THIRTY_DAYS_MS).toISOString(),
    }
  }
  return { price }
}

async function migrate() {
  const tx = client.transaction()

  // Restaurant info (singleton)
  tx.createOrReplace({
    _id: 'restaurant-singleton',
    _type: 'restaurant',
    ...defaultData.restaurant,
  })

  // Social links (singleton)
  tx.createOrReplace({
    _id: 'socialLinks-singleton',
    _type: 'socialLinks',
    ...defaultData.social,
  })

  // Site meta: developer + SabrWare credit (singleton)
  tx.createOrReplace({
    _id: 'siteMeta-singleton',
    _type: 'siteMeta',
    developerLinkedin: defaultData.developer?.linkedin,
    developerInstagram: defaultData.developer?.instagram,
    sabrwareName: defaultData.sabrware?.name,
    sabrwareTagline: defaultData.sabrware?.tagline,
    sabrwareWebsite: defaultData.sabrware?.website,
  })

  // Categories (skip the synthetic "all" category, the site adds that itself)
  const realCategories = defaultData.categories.filter(c => c.id !== 'all')
  realCategories.forEach((c, i) => {
    tx.createOrReplace({
      _id: `category-${c.id}`,
      _type: 'category',
      categoryId: c.id,
      name: c.name,
      icon: c.icon,
      order: i,
    })
  })

  // Menu items (referencing the category docs created above)
  defaultData.menu.forEach((item, i) => {
    const sizes = item.sizes && item.sizes.length
      ? item.sizes.map(s => ({ size: s.size, ...migratePrice(s) }))
      : undefined

    tx.createOrReplace({
      _id: `menuItem-${item.id}`,
      _type: 'menuItem',
      name: item.name,
      category: { _type: 'reference', _ref: `category-${item.category}` },
      sizes,
      ...(sizes ? {} : migratePrice(item)),
      order: i,
      // Photos aren't migrated automatically (they're plain URLs, not Sanity
      // image assets). Add photos manually in the Studio after migrating.
    })
  })

  // Offers
  const offers = defaultData.offers || []
  offers.forEach((offer, i) => {
    tx.createOrReplace({
      _id: `offer-${offer.id}`,
      _type: 'offer',
      enabled: offer.enabled,
      popup: offer.popup || false,
      badge: offer.badge,
      title: offer.title,
      emoji: offer.emoji,
      deal: offer.deal,
      description: offer.description,
      buttonText: offer.buttonText,
      order: i,
    })
  })

  await tx.commit()

  console.log(`Migrated:
  - 1 restaurant document
  - 1 social links document
  - 1 site meta document
  - ${realCategories.length} categories
  - ${defaultData.menu.length} menu items
  - ${offers.length} offers

Note: menu item photos were not migrated (the old data used plain image
URLs, not Sanity image assets). Open the Studio and upload photos manually
for each item, or leave them empty to keep the placeholder icon.

Note: any items that had a permanent discount in the old data were migrated
with a 30-day discount window starting now. Open the Studio and adjust
"Discount Ends At" to the real end date for each one.`)
}

migrate().catch(err => {
  console.error('Migration failed:', err.message)
  process.exit(1)
})
