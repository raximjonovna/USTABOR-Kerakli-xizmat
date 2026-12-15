import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Star, Shield, MapPin, MessageSquare, Clock, ArrowLeft } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function CategoryDetailsPage() {
  const { id } = useParams()
  const { t, i18n } = useTranslation()
  const { categories, masters, regions, reviews } = useApp()
  const lang = i18n.language || 'uz'
  const cat = categories.find(c => c.id === id)

  const list = masters.filter(
    m => m.specialty === id || m.categories?.includes(id)
  )

  if (!cat) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-[var(--color-muted)] mb-4">{t('common.noResults')}</p>
        <Link to="/services" className="btn-primary">Xizmatlarga qaytish</Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/services" className="inline-flex items-center gap-1 text-sm text-[var(--color-accent)] mb-6 hover:underline">
        <ArrowLeft className="w-4 h-4" /> Barcha xizmatlar
      </Link>

      {/* Category header */}
      <div className="card p-6 mb-8">
        <h1 className="text-2xl font-bold mb-2">{cat.name[lang] || cat.name.uz}</h1>
        <p className="text-[var(--color-muted)] mb-3">{cat.description?.[lang] || cat.description?.uz}</p>
        <div className="flex flex-wrap gap-4 text-sm">
          <span className="font-medium text-[var(--color-accent)]">{list.length} usta</span>
          <span className="text-[var(--color-muted)]">
            O‘rtacha reyting:{' '}
            {list.length
              ? (list.reduce((s, m) => s + (m.rating || 0), 0) / list.length).toFixed(1)
              : '—'}
          </span>
        </div>
      </div>

      {/* Masters list */}
      {list.length === 0 ? (
        <div className="card p-12 text-center text-[var(--color-muted)]">
          <p className="mb-2">Bu yo‘nalishda hali usta yo‘q</p>
          <p className="text-sm">Tez orada yangi ustalar qo‘shiladi</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map(m => {
            const region = regions.find(r => r.id === m.region)
            const masterReviews = reviews.filter(r => r.masterId === m.id)
            const specialtyNames = (m.categories || [m.specialty])
              .map(cid => categories.find(c => c.id === cid)?.name?.[lang])
              .filter(Boolean)
              .join(', ')

            return (
              <div key={m.id} className="card p-5 flex flex-col hover:border-[var(--color-accent)] transition">
                {/* Header */}
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-14 h-14 rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent)] flex items-center justify-center font-bold text-xl shrink-0">
                    {m.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-semibold truncate">{m.name}</h3>
                      {m.verified && (
                        <Shield className="w-4 h-4 text-[var(--color-accent)] shrink-0" title="Tasdiqlangan" />
                      )}
                    </div>
                    {/* Yo'nalish / mutaxassislik */}
                    <p className="text-xs text-[var(--color-accent)] font-medium mt-0.5">
                      {specialtyNames || cat.name[lang]}
                    </p>
                    <div className="flex items-center gap-1 text-xs text-[var(--color-muted)] mt-1">
                      <MapPin className="w-3 h-3" />
                      {region?.name?.[lang] || m.region}{m.district ? `, ${m.district}` : ''}
                    </div>
                  </div>
                </div>

                {/* Bio snippet */}
                {(m.bio?.[lang] || m.bio?.uz) && (
                  <p className="text-xs text-[var(--color-muted)] line-clamp-2 mb-3">
                    {m.bio[lang] || m.bio.uz}
                  </p>
                )}

                {/* Stats */}
                <div className="flex flex-wrap items-center gap-3 text-sm mb-3">
                  <span className="flex items-center gap-1 text-amber-500 font-medium">
                    <Star className="w-4 h-4 fill-current" />
                    {m.rating || '—'}
                  </span>
                  <span className="flex items-center gap-1 text-[var(--color-muted)]">
                    <MessageSquare className="w-3.5 h-3.5" />
                    {masterReviews.length || m.reviewsCount || 0} sharh
                  </span>
                  <span className="flex items-center gap-1 text-[var(--color-muted)]">
                    <Clock className="w-3.5 h-3.5" />
                    {m.experience} yil
                  </span>
                </div>

                {/* Last review preview */}
                {masterReviews.length > 0 && (
                  <div className="bg-gray-50 dark:bg-[var(--color-dark-border)]/40 rounded-lg p-3 mb-3">
                    <div className="flex items-center gap-1 text-amber-500 text-xs mb-1">
                      <Star className="w-3 h-3 fill-current" />
                      {masterReviews[0].rating}
                      <span className="text-[var(--color-muted)] ml-1">— {masterReviews[0].customerName}</span>
                    </div>
                    <p className="text-xs text-[var(--color-muted)] line-clamp-2">
                      {masterReviews[0].comment?.[lang] || masterReviews[0].comment?.uz}
                    </p>
                  </div>
                )}

                {/* Price + actions */}
                <div className="mt-auto pt-3 border-t border-[var(--color-border)] dark:border-[var(--color-dark-border)] flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[var(--color-accent)]">
                    dan {(m.priceFrom / 1000).toFixed(0)} 000 so‘m
                  </span>
                  <div className="flex gap-2">
                    <Link to={`/masters/${m.id}`} className="btn-secondary text-xs py-1.5 px-3">
                      Profil
                    </Link>
                    <Link to={`/customer/orders/create?master=${m.id}`} className="btn-primary text-xs py-1.5 px-3">
                      Buyurtma
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
