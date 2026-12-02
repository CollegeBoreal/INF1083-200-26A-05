import { useEffect, useMemo, useRef, useState } from 'react'
import Icon from './Icons'
import CustomFoodModal from './CustomFoodModal'
import { CATEGORIES } from '../data/foods'
import { foodName, normalize } from '../i18n'
import { defaultMealForNow, makeId, round, servingLabel } from '../lib/nutrition'
import { searchOpenFoodFacts } from '../lib/openFoodFacts'
import { searchUsda } from '../lib/usda'

export default function Foods({ t, lang, foods, customFoods, onOpenPicker, onCreate }) {
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('all')
  const [createOpen, setCreateOpen] = useState(false)
  const [onlineQuery, setOnlineQuery] = useState('')
  const [provider, setProvider] = useState('off')
  const [onlineResults, setOnlineResults] = useState([])
  const [onlineState, setOnlineState] = useState('idle')
  const [searchedTerm, setSearchedTerm] = useState('')
  const request = useRef(null)

  useEffect(() => () => { request.current?.abort(); request.current = null }, [])

  function changeProvider(next) {
    request.current?.abort()
    request.current = null
    setProvider(next)
    setOnlineState('idle')
    setOnlineResults([])
  }

  async function searchOnline(e) {
    e.preventDefault()
    const term = onlineQuery.trim()
    if (term.length < 2) return
    request.current?.abort()
    const controller = new AbortController()
    request.current = controller
    setOnlineState('loading')
    setOnlineResults([])
    setSearchedTerm(term)
    const timeout = setTimeout(() => controller.abort(), 15000)
    try {
      const results = await (provider === 'usda' ? searchUsda : searchOpenFoodFacts)(term, { signal: controller.signal })
      if (request.current !== controller) return
      setOnlineResults(results)
      setOnlineState('done')
    } catch (error) {
      if (request.current === controller) setOnlineState(error.message === 'MISSING_KEY' ? 'missingKey' : 'error')
    } finally {
      clearTimeout(timeout)
    }
  }

  function selectOnline(food) {
    if (!foods.some((item) => item.id === food.id)) onCreate(food)
    onOpenPicker(defaultMealForNow(), food.id)
  }

  const categories = useMemo(
    () => ['all', ...CATEGORIES, ...(customFoods.length ? ['custom'] : [])],
    [customFoods.length],
  )

  const filtered = useMemo(() => {
    const q = normalize(query)
    return foods.filter((f) => {
      const inCat = cat === 'all' || f.category === cat
      if (!inCat) return false
      if (!q) return true
      return normalize(`${f.names.fr} ${f.names.ar} ${f.names.en}`).includes(q)
    })
  }, [foods, cat, query])

  const catLabel = (c) => (c === 'all' ? t('filter.all') : c === 'custom' ? t('foods.custom') : t(`cat.${c}`))

  function handleCreate(data) {
    onCreate({
      id: makeId('custom'),
      category: 'custom',
      custom: true,
      emoji: '🍽️',
      names: { fr: data.name, ar: data.name, en: data.name },
      per100: {
        kcal: data.kcal,
        protein: data.protein,
        carbs: data.carbs,
        fat: data.fat,
      },
      serving: { grams: data.serving, unit: 'portion' },
      liquid: false,
    })
  }

  return (
    <div className="screen screen-foods">
      <header className="page-head">
        <div>
          <p className="eyebrow">{foods.length} · {t('filter.all')}</p>
          <h1>{t('foods.title')}</h1>
          <p className="page-sub">{t('foods.subtitle')}</p>
        </div>
        <button type="button" className="btn btn-ghost head-cta" onClick={() => setCreateOpen(true)}>
          <Icon name="sparkle" size={17} />
          {t('foods.create')}
        </button>
      </header>

      <section className="online-search card" aria-labelledby="online-title">
        <div className="online-search-head">
          <div>
            <h2 id="online-title">{t('online.title')}</h2>
            <p>{t('online.description')}</p>
          </div>
          <span className="online-badge">{provider === 'off' ? 'Open Food Facts' : 'USDA'}</span>
        </div>
        <div className="segmented online-provider" role="group" aria-label={t('online.source')}>
          <button type="button" className={provider === 'off' ? 'is-active' : ''} aria-pressed={provider === 'off'} onClick={() => changeProvider('off')}>Open Food Facts</button>
          <button type="button" className={provider === 'usda' ? 'is-active' : ''} aria-pressed={provider === 'usda'} onClick={() => changeProvider('usda')}>USDA</button>
        </div>
        <form className="online-search-form" onSubmit={searchOnline}>
          <label className="searchbar">
            <Icon name="search" size={18} />
            <input type="search" value={onlineQuery} onChange={(e) => setOnlineQuery(e.target.value)} placeholder={t('online.placeholder')} aria-label={t('online.placeholder')} />
          </label>
          <button className="btn btn-primary" type="submit" disabled={onlineQuery.trim().length < 2 || onlineState === 'loading'}>
            {onlineState === 'loading' ? t('online.loading') : t('online.search')}
          </button>
        </form>
        <p className="online-note">{t('online.privacy')} {provider === 'off' ? <a href="https://world.openfoodfacts.org/" target="_blank" rel="noreferrer">Open Food Facts</a> : <a href="https://fdc.nal.usda.gov/" target="_blank" rel="noreferrer">USDA FoodData Central</a>} · {provider === 'off' ? t('online.notice') : t('online.usdaNotice')}</p>
        <div aria-live="polite">
          {onlineState === 'missingKey' && <p className="online-message" role="alert">{t('online.missingKey')}</p>}
          {onlineState === 'error' && <p className="online-message" role="alert">{t('online.error')}</p>}
          {onlineState === 'done' && onlineResults.length === 0 && <p className="online-message">{t('online.empty', { q: searchedTerm })}</p>}
          {onlineState === 'done' && onlineResults.length > 0 && (
            <ul className="food-list online-results">
              {onlineResults.map((food) => (
                <li key={food.id}>
                  <button type="button" className="food-row" onClick={() => selectOnline(food)}>
                    <span className="food-emoji" aria-hidden="true">{food.emoji}</span>
                    <span className="food-main">
                      <span className="food-name">{foodName(food, lang)}</span>
                      {food.brand && <span className="food-meta">{food.brand}</span>}
                      <span className="food-meta">{round(food.per100.kcal)} kcal · {t('macroShort.protein')} {round(food.per100.protein, 1)} · {t('macroShort.carbs')} {round(food.per100.carbs, 1)} · {t('macroShort.fat')} {round(food.per100.fat, 1)} g / 100 g</span>
                    </span>
                    <span className="food-add" aria-hidden="true"><Icon name="plus" size={16} /></span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <label className="searchbar big">
        <Icon name="search" size={19} />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('foods.search')}
          aria-label={t('foods.search')}
        />
        {query && (
          <button
            type="button"
            className="search-clear"
            onClick={() => setQuery('')}
            aria-label={t('common.close')}
          >
            <Icon name="close" size={15} />
          </button>
        )}
      </label>

      <div className="chips scroll-x" role="tablist" aria-label={t('foods.title')}>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={cat === c}
            className={`chip ${cat === c ? 'is-active' : ''}`}
            onClick={() => setCat(c)}
          >
            {catLabel(c)}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state card">
          <span className="empty-emoji" aria-hidden="true">🥘</span>
          <p>{t('foods.noResult', { q: query })}</p>
          <button type="button" className="btn btn-primary" onClick={() => setCreateOpen(true)}>
            <Icon name="plus" size={17} />
            {t('foods.create')}
          </button>
        </div>
      ) : (
        <ul className="food-list">
          {filtered.map((f) => {
            const ratio = f.serving.grams / 100
            const kcal = round(f.per100.kcal * ratio)
            return (
              <li key={f.id}>
                <button
                  type="button"
                  className="food-row"
                  onClick={() => onOpenPicker(defaultMealForNow(), f.id)}
                >
                  <span className="food-emoji" aria-hidden="true">{f.emoji}</span>
                  <span className="food-main">
                    <span className="food-name">
                      {foodName(f, lang)}
                      {f.custom && <span className="tag">{t('foods.custom')}</span>}
                    </span>
                    <span className="food-meta">
                      {servingLabel(f, t)} · <strong>{kcal}</strong> {t('common.kcal')}
                    </span>
                    <span className="food-meta muted">
                      {t('macroShort.protein')} {round(f.per100.protein * ratio, 1)}
                      {' · '}
                      {t('macroShort.carbs')} {round(f.per100.carbs * ratio, 1)}
                      {' · '}
                      {t('macroShort.fat')} {round(f.per100.fat * ratio, 1)}
                      {' g'}
                    </span>
                  </span>
                  <span className="food-add" aria-hidden="true">
                    <Icon name="plus" size={16} />
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      )}

      {createOpen && (
        <CustomFoodModal t={t} onClose={() => setCreateOpen(false)} onSave={handleCreate} />
      )}
    </div>
  )
}
