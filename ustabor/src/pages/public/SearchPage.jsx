import { useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Star, Shield } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function SearchPage() {
  const [params] = useSearchParams()
  const q = params.get('q') || ''
  const region = params.get('region') || ''
  const { t, i18n } = useTranslation()
  const { masters, categories, regions } = useApp()
  const lang = i18n.language || 'uz'

  const results = useMemo(() => {
    let list = [...masters]
    if (q) {
      const lower = q.toLowerCase()
      list = list.filter(m =>
        m.name.toLowerCase().includes(lower) ||
        (m.bio?.[lang] || '').toLowerCase().includes(lower) ||
        m.specialty.includes(lower) ||
        categories.find(c => c.id === m.specialty)?.name[lang]?.toLowerCase().includes(lower)
      )
    }
    if (region) list = list.filter(m => m.region === region)
    return list.sort((a, b) => b.rating - a.rating)
  }, [masters, q, region, categories, lang])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-2">Qidiruv natijalari</h1>
      <p className="text-[var(--color-muted)] mb-6">
        {q && `"${q}"`} {region && `• ${regions.find(r => r.id === region)?.name[lang]}`} — {results.length} natija
      </p>
      {results.length === 0 ? (
        <div className="card p-12 text-center">{t('common.noResults')}</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map(m => (
            <Link key={m.id} to={`/masters/${m.id}`} className="card p-5 hover:border-[var(--color-accent)] transition">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-[var(--color-accent)]/20 flex items-center justify-center text-[var(--color-accent)] font-bold">{m.name.charAt(0)}</div>
                <div>
                  <h3 className="font-semibold flex items-center gap-1">{m.name} {m.verified && <Shield className="w-3.5 h-3.5 text-[var(--color-accent)]" />}</h3>
                  <p className="text-xs text-[var(--color-muted)]">{categories.find(c => c.id === m.specialty)?.name[lang]}</p>
                </div>
              </div>
              <div className="flex justify-between text-sm">
                <span className="flex items-center gap-1 text-amber-500"><Star className="w-3.5 h-3.5 fill-current" /> {m.rating}</span>
                <span className="font-medium text-[var(--color-accent)]">dan {(m.priceFrom/1000).toFixed(0)}k</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
