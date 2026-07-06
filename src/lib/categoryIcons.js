import { UtensilsCrossed, Pizza, Drumstick, Wheat, Package, LayoutGrid, Sunrise, Triangle, Cookie, Sandwich, Soup } from 'lucide-react'

// Lucide has no exact glyphs for a few of these (momo, fuska/chotpoti, singara),
// so those map to the closest reasonable shape rather than a literal icon.
export const categoryIcons = {
  all: UtensilsCrossed,
  pizza: Pizza,
  'fried-items': Drumstick,
  pasta: Wheat,
  momo: Package,
  platters: LayoutGrid,
  breakfast: Sunrise,
  singara: Triangle,
  fuska: Cookie,
  sandwiches: Sandwich,
  ramen: Soup,
}

export function getCategoryIcon(categoryId) {
  return categoryIcons[categoryId] || UtensilsCrossed
}
