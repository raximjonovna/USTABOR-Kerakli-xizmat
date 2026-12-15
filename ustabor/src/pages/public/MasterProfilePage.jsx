import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Star, Shield, MapPin, Phone, Clock, Heart } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function MasterProfilePage() {
  const { id } = useParams()
  const { t, i18n } = useTranslation()
  const { masters, categories, regions, reviews, toggleFavorite, isFavorite, currentUser } = useApp()
  const lang = i18n.language || 'uz'
  const master = masters.find(m => m.id === id)

  if (!master) {
    return <div className="max-w-7xl mx-auto px-4 py-20 text-center"><p>{t('common.noResults')}</p><Link to="/masters" className="btn-primary mt-4 inline-block">Orqaga</Link></div>
  }

  const cat = categories.find(c => c.id === master.specialty)
  const region = regions.find(r => r.id === master.region)
  const masterReviews = reviews.filter(r => r.masterId === master.id)

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="card p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row gap-6">
          <div className="w-24 h-24 rounded-2xl bg-[var(--color-accent)]/20 flex items-center justify-center text-[var(--color-accent)] font-bold text-4xl shrink-0">
            {master.name.charAt(0)}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-bold">{master.name}</h1>
              {master.verified && <span className="badge-success flex items-center gap-1"><Shield className="w-3 h-3" /> {t('common.verified')}</span>}
              {master.available && <span className="badge-info">{t('common.available')}</span>}
            </div>
            <p className="text-[var(--color-muted)] mt-1">{cat?.name[lang]}</p>
            <div className="flex flex-wrap items-center gap-4 mt-3 text-sm">
              <span className="flex items-center gap-1 text-amber-500 font-medium"><Star className="w-4 h-4 fill-current" /> {master.rating} ({master.reviewsCount} {t('common.reviews')})</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {master.experience} {t('common.experience')}</span>
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {region?.name[lang]}, {master.district}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed">{master.bio?.[lang] || master.bio?.uz}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to={`/customer/orders/create?master=${master.id}`} className="btn-primary">{t('common.orderNow')}</Link>
              {currentUser && (
                <button onClick={() => toggleFavorite(master.id)} className="btn-secondary">
                  <Heart className={`w-4 h-4 ${isFavorite(master.id) ? 'fill-red-500 text-red-500' : ''}`} />
                  {isFavorite(master.id) ? t('common.removeFromFavorites') : t('common.addToFavorites')}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold mb-4">Xizmatlar va narxlar</h2>
        <div className="grid gap-3">
          {(master.services || []).map(s => (
            <div key={s.id} className="card p-4 flex items-center justify-between">
              <span>{s.name[lang] || s.name.uz}</span>
              <span className="font-semibold text-[var(--color-accent)]">{(s.price / 1000).toFixed(0)} 000 so'm</span>
            </div>
          ))}
          {(!master.services || master.services.length === 0) && (
            <p className="text-[var(--color-muted)] text-sm">Narx: {t('common.priceFrom')} {(master.priceFrom / 1000).toFixed(0)} 000 so'm</p>
          )}
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold mb-4">Sharhlar ({masterReviews.length})</h2>
        {masterReviews.length === 0 ? (
          <p className="text-[var(--color-muted)] text-sm">Hali sharh yo'q</p>
        ) : (
          <div className="space-y-3">
            {masterReviews.map(r => (
              <div key={r.id} className="card p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{r.customerName}</span>
                  <span className="flex items-center gap-1 text-amber-500 text-sm"><Star className="w-3.5 h-3.5 fill-current" /> {r.rating}</span>
                </div>
                <p className="text-sm text-[var(--color-muted)]">{r.comment?.[lang] || r.comment?.uz}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
