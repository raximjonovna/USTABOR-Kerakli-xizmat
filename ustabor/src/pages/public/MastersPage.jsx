import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Star, Shield, MapPin, Heart, Search } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function MastersPage() {
  const { t, i18n } = useTranslation()
  const { masters, categories, regions, toggleFavorite, isFavorite, currentUser } = useApp()
  const lang = i18n.language || 'uz'

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [region, setRegion] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [minRating, setMinRating] = useState('')
  const [verifiedOnly, setVerifiedOnly] = useState(false)
  const [availableOnly, setAvailableOnly] = useState(false)
  const [sort, setSort] = useState('rating')

  const filtered = useMemo(() => {
    let list = [...masters]
    if (search) {
      const q = search.toLowerCase()
      list = list.filter(m => m.name.toLowerCase().includes(q) || (m.bio?.[lang] || '').toLowerCase().includes(q))
    }
    if (category) list = list.filter(m => m.specialty === category || m.categories?.includes(category))
    if (region) list = list.filter(m => m.region === region)
    if (minPrice) list = list.filter(m => m.priceFrom >= Number(minPrice))
    if (maxPrice) list = list.filter(m => m.priceFrom <= Number(maxPrice))
    if (minRating) list = list.filter(m => m.rating >= Number(minRating))
    if (verifiedOnly) list = list.filter(m => m.verified)
    if (availableOnly) list = list.filter(m => m.available)

    list.sort((a, b) => {
      if (sort === 'rating') return b.rating - a.rating
      if (sort === 'price_asc') return a.priceFrom - b.priceFrom
      if (sort === 'price_desc') return b.priceFrom - a.priceFrom
      if (sort === 'reviews') return b.reviewsCount - a.reviewsCount
      if (sort === 'experience') return b.experience - a.experience
      return 0
    })
    return list
  }, [masters, search, category, region, minPrice, maxPrice, minRating, verifiedOnly, availableOnly, sort, lang])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold mb-6">{t('nav.masters')}</h1>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Filters */}
        <aside className="lg:w-64 shrink-0 space-y-4">
          <div className="card p-4 space-y-4">
            <h3 className="font-semibold text-sm">{t('common.filter')}</h3>
            <div>
              <label className="text-xs text-[var(--color-muted)]">Qidiruv</label>
              <div className="relative mt-1">
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input value={search} onChange={e => setSearch(e.target.value)} className="input pl-8 text-sm" placeholder="Ism..." />
              </div>
            </div>
            <div>
              <label className="text-xs text-[var(--color-muted)]">Kategoriya</label>
              <select value={category} onChange={e => setCategory(e.target.value)} className="input text-sm mt-1">
                <option value="">{t('common.all')}</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name[lang]}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-[var(--color-muted)]">Viloyat</label>
              <select value={region} onChange={e => setRegion(e.target.value)} className="input text-sm mt-1">
                <option value="">{t('common.all')}</option>
                {regions.map(r => <option key={r.id} value={r.id}>{r.name[lang]}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs text-[var(--color-muted)]">Min narx</label>
                <input type="number" value={minPrice} onChange={e => setMinPrice(e.target.value)} className="input text-sm mt-1" placeholder="0" />
              </div>
              <div>
                <label className="text-xs text-[var(--color-muted)]">Max narx</label>
                <input type="number" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} className="input text-sm mt-1" placeholder="999999" />
              </div>
            </div>
            <div>
              <label className="text-xs text-[var(--color-muted)]">Min reyting</label>
              <select value={minRating} onChange={e => setMinRating(e.target.value)} className="input text-sm mt-1">
                <option value="">Barchasi</option>
                <option value="4">4+</option>
                <option value="4.5">4.5+</option>
                <option value="4.8">4.8+</option>
              </select>
            </div>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={verifiedOnly} onChange={e => setVerifiedOnly(e.target.checked)} className="rounded" />
              Faqat tasdiqlangan
            </label>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="checkbox" checked={availableOnly} onChange={e => setAvailableOnly(e.target.checked)} className="rounded" />
              Hozir mavjud
            </label>
          </div>
        </aside>

        {/* List */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-[var(--color-muted)]">{filtered.length} usta topildi</p>
            <select value={sort} onChange={e => setSort(e.target.value)} className="input text-sm w-auto">
              <option value="rating">Eng yuqori reyting</option>
              <option value="price_asc">Eng arzon</option>
              <option value="price_desc">Eng qimmat</option>
              <option value="reviews">Eng ko'p sharh</option>
              <option value="experience">Eng tajribali</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="card p-12 text-center text-[var(--color-muted)]">{t('common.noResults')}</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map(master => (
                <div key={master.id} className="card p-5">
                  <div className="flex items-start gap-3">
                    <div className="w-14 h-14 rounded-full bg-[var(--color-accent)]/20 flex items-center justify-center text-[var(--color-accent)] font-bold text-xl shrink-0">
                      {master.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold truncate">{master.name}</h3>
                        {master.verified && <Shield className="w-4 h-4 text-[var(--color-accent)] shrink-0" />}
                      </div>
                      <p className="text-xs text-[var(--color-muted)]">
                        {categories.find(c => c.id === master.specialty)?.name[lang] || master.specialty}
                      </p>
                      <div className="flex items-center gap-3 mt-1 text-sm">
                        <span className="flex items-center gap-1 text-amber-500">
                          <Star className="w-3.5 h-3.5 fill-current" /> {master.rating}
                        </span>
                        <span className="text-[var(--color-muted)]">{master.reviewsCount} sharh</span>
                        <span className="text-[var(--color-muted)]">{master.experience} yil</span>
                      </div>
                      <div className="flex items-center gap-1 mt-1 text-xs text-[var(--color-muted)]">
                        <MapPin className="w-3 h-3" />
                        {regions.find(r => r.id === master.region)?.name[lang] || master.region}
                      </div>
                    </div>
                    {currentUser && (
                      <button onClick={() => toggleFavorite(master.id)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-[var(--color-dark-border)]">
                        <Heart className={`w-5 h-5 ${isFavorite(master.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                      </button>
                    )}
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-semibold text-[var(--color-accent)]">
                      {t('common.priceFrom')} {(master.priceFrom / 1000).toFixed(0)} 000 so'm
                    </span>
                    <div className="flex gap-2">
                      <Link to={`/masters/${master.id}`} className="btn-secondary text-xs py-1.5 px-3">{t('common.viewProfile')}</Link>
                      <Link to={`/customer/orders/create?master=${master.id}`} className="btn-primary text-xs py-1.5 px-3">{t('common.orderNow')}</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
