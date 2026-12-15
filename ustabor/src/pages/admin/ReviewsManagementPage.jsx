import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import storage from '../../services/storage'
import { Star, Trash2, Search } from 'lucide-react'

export default function ReviewsManagementPage() {
  const { reviews, setReviews, masters } = useApp()
  const [search, setSearch] = useState('')
  const [minRating, setMinRating] = useState('')

  const remove = (id) => {
    if (!confirm('Sharhni o\'chirishni tasdiqlaysizmi?')) return
    const updated = reviews.filter(r => r.id !== id)
    setReviews(updated)
    storage.setReviews(updated)
  }

  const filtered = reviews
    .filter(r => !search || r.customerName?.toLowerCase().includes(search.toLowerCase()) || (r.comment?.uz || '').toLowerCase().includes(search.toLowerCase()))
    .filter(r => !minRating || r.rating >= Number(minRating))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Sharhlar</h1>
          <p className="text-sm text-[var(--color-muted)]">Jami: {reviews.length}</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Qidirish..." className="input pl-9 text-sm w-48" />
          </div>
          <select value={minRating} onChange={e => setMinRating(e.target.value)} className="input text-sm w-auto">
            <option value="">Barcha reyting</option>
            <option value="5">5 yulduz</option>
            <option value="4">4+</option>
            <option value="3">3+</option>
          </select>
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map(r => {
          const master = masters.find(m => m.id === r.masterId)
          return (
            <div key={r.id} className="card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="font-semibold">{r.customerName}</span>
                    <span className="text-[var(--color-muted)] text-xs">→</span>
                    <span className="text-sm text-[var(--color-accent)]">{master?.name || 'Usta'}</span>
                    <span className="flex items-center gap-0.5 text-amber-500 text-sm font-medium">
                      <Star className="w-3.5 h-3.5 fill-current" /> {r.rating}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--color-muted)]">{r.comment?.uz || r.comment?.en || '—'}</p>
                  <p className="text-xs text-[var(--color-muted)] mt-1">{r.createdAt ? new Date(r.createdAt).toLocaleDateString('uz-UZ') : ''}</p>
                </div>
                <button onClick={() => remove(r.id)} className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 shrink-0">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          )
        })}
        {filtered.length === 0 && <div className="card p-12 text-center text-[var(--color-muted)]">Sharh topilmadi</div>}
      </div>
    </div>
  )
}
