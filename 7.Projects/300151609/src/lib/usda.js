function valueFor(nutrients, id, unit) {
  const entry = nutrients.find((n) => Number(n.nutrientId) === id && String(n.unitName || '').toLowerCase() === unit)
  if (!entry || entry.value === null || entry.value === undefined || entry.value === '') return null
  const value = Number(entry.value)
  return Number.isFinite(value) && value >= 0 ? value : null
}

// Search results provide nutrient values per 100 g; skip incomplete products.
export function mapUsdaFood(food) {
  const name = String(food?.description || '').trim()
  if (!food?.fdcId || !name || !Array.isArray(food.foodNutrients)) return null
  const kcal = valueFor(food.foodNutrients, 1008, 'kcal')
  const protein = valueFor(food.foodNutrients, 1003, 'g')
  const carbs = valueFor(food.foodNutrients, 1005, 'g')
  const fat = valueFor(food.foodNutrients, 1004, 'g')
  if ([kcal, protein, carbs, fat].some(value => value === null)) return null
  return {
    id: `usda-${food.fdcId}`, category: 'custom', custom: true, source: 'USDA FoodData Central',
    emoji: '🍽️', names: { fr: name, ar: name, en: name },
    brand: String(food.brandName || food.brandOwner || '').trim(),
    per100: { kcal, protein, carbs, fat }, serving: { grams: 100, unit: 'portion' }, liquid: false,
  }
}

export async function searchUsda(query, { signal, fetcher = fetch } = {}) {
  const term = query.trim()
  if (term.length < 2) return []
  const response = await fetcher(`/api/usda/search?${new URLSearchParams({ q: term })}`, { signal })
  if (!response.ok) {
    let error
    try { error = (await response.json()).error } catch { /* generic error */ }
    throw new Error(error === 'MISSING_KEY' ? 'MISSING_KEY' : 'SEARCH_FAILED')
  }
  const data = await response.json()
  if (!Array.isArray(data.foods)) throw new Error('SEARCH_FAILED')
  const results = new Map()
  for (const food of data.foods) {
    const mapped = mapUsdaFood(food)
    if (mapped && !results.has(mapped.id)) results.set(mapped.id, mapped)
  }
  return [...results.values()]
}
