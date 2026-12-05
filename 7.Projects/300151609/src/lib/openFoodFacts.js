const SEARCH_URL = 'https://world.openfoodfacts.org/cgi/search.pl'
const FIELDS = 'code,product_name,product_name_fr,product_name_ar,product_name_en,brands,nutriments'

function nutrient(value) {
  if (value === null || value === undefined || value === '') return null
  const number = Number(value)
  return Number.isFinite(number) && number >= 0 ? number : null
}

// Only use products with all four per-100 values; missing values are not zero.
export function mapProduct(product) {
  const code = String(product?.code || '').trim()
  const name = String(product?.product_name || product?.product_name_fr || product?.product_name_en || product?.product_name_ar || '').trim()
  const n = product?.nutriments || {}
  const kcal = nutrient(n['energy-kcal_100g'])
  const protein = nutrient(n.proteins_100g)
  const carbs = nutrient(n.carbohydrates_100g)
  const fat = nutrient(n.fat_100g)
  if (!code || !name || [kcal, protein, carbs, fat].some(value => value === null)) return null
  const localized = (language) => String(product[`product_name_${language}`] || name).trim() || name
  return {
    id: `off-${code}`,
    category: 'custom', custom: true, source: 'Open Food Facts', emoji: '🍽️',
    names: { fr: localized('fr'), ar: localized('ar'), en: localized('en') },
    brand: String(product.brands || '').trim(),
    per100: { kcal, protein, carbs, fat },
    serving: { grams: 100, unit: 'portion' }, liquid: false,
  }
}

export async function searchOpenFoodFacts(query, { signal, fetcher = fetch } = {}) {
  const term = query.trim()
  if (term.length < 2) return []
  const url = new URL(SEARCH_URL)
  url.search = new URLSearchParams({ search_terms: term, search_simple: '1', action: 'process', json: '1', page_size: '24', fields: FIELDS }).toString()
  const response = await fetcher(url.toString(), { signal, headers: { Accept: 'application/json' } })
  if (!response.ok) throw new Error(`Open Food Facts returned ${response.status}`)
  const data = await response.json()
  if (!Array.isArray(data.products)) throw new Error('Invalid Open Food Facts response')
  const unique = new Map()
  for (const product of data.products) {
    const mapped = mapProduct(product)
    if (mapped && !unique.has(mapped.id)) unique.set(mapped.id, mapped)
  }
  return [...unique.values()]
}
