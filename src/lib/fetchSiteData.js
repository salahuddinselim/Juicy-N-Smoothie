import { sanityClient, sanityConfigured, urlForImage } from './sanityClient'

const SITE_QUERY = `{
  "restaurant": *[_type == "restaurant"][0]{name, tagline, subtitle, phone, hours, location},
  "social": *[_type == "socialLinks"][0]{facebook, instagram, twitter},
  "siteMeta": *[_type == "siteMeta"][0]{developerLinkedin, developerInstagram, sabrwareName, sabrwareTagline, sabrwareWebsite},
  "categories": *[_type == "category"] | order(order asc) {"id": categoryId, name, icon},
  "menu": *[_type == "menuItem"] | order(order asc) {
    "id": _id,
    name,
    "category": category->categoryId,
    sizes,
    price,
    discountPrice,
    discountEndsAt,
    ingredients,
    photo
  },
  "offers": *[_type == "offer"] | order(order asc) {
    "id": _id,
    enabled,
    popup,
    badge,
    title,
    emoji,
    deal,
    description,
    buttonText
  }
}`

// Resolves a Sanity price/discountPrice/discountEndsAt trio into the
// {price, originalPrice} shape the front-end already renders (MenuCard shows
// originalPrice crossed out whenever it's higher than price). The discount
// only applies while discountEndsAt is still in the future, so it reverts to
// the regular price automatically once it expires, no manual cleanup needed.
function resolvePrice({ price, discountPrice, discountEndsAt }) {
  const discountActive = discountPrice != null && discountEndsAt && new Date(discountEndsAt) > new Date()
  return discountActive
    ? { price: discountPrice, originalPrice: price }
    : { price }
}

// Fetches all site content from Sanity and reshapes it to match the app's
// existing data.js schema, so components never need to know the source changed.
// Returns null when Sanity isn't configured, so callers can fall back to defaultData.
export async function fetchSiteData() {
  if (!sanityConfigured) return null

  const result = await sanityClient.fetch(SITE_QUERY)

  return {
    restaurant: result.restaurant,
    social: result.social || {},
    sabrware: {
      name: result.siteMeta?.sabrwareName,
      tagline: result.siteMeta?.sabrwareTagline,
      website: result.siteMeta?.sabrwareWebsite,
    },
    developer: {
      linkedin: result.siteMeta?.developerLinkedin,
      instagram: result.siteMeta?.developerInstagram,
    },
    categories: [
      { id: 'all', name: 'All', icon: '🍽️' },
      ...(result.categories || []),
    ],
    menu: (result.menu || []).map(({ photo, price, discountPrice, discountEndsAt, sizes, ...item }) => ({
      ...item,
      image: urlForImage(photo),
      sizes: sizes?.length
        ? sizes.map(({ size, price: sizePrice, discountPrice: sizeDiscountPrice, discountEndsAt: sizeDiscountEndsAt }) => ({
            size,
            ...resolvePrice({ price: sizePrice, discountPrice: sizeDiscountPrice, discountEndsAt: sizeDiscountEndsAt }),
          }))
        : undefined,
      ...(sizes?.length ? {} : resolvePrice({ price, discountPrice, discountEndsAt })),
    })),
    offers: result.offers || [],
  }
}
