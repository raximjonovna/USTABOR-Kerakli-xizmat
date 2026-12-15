import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import storage from '../../services/storage'
import { MapPin, Users } from 'lucide-react'

export default function RegionsManagementPage() {
  const { regions, masters } = useApp()
  const [search, setSearch] = useState('')

  const filtered = regions.filter(r =>
    !search ||
    r.name?.uz?.toLowerCase().includes(search.toLowerCase()) ||
    r.name?.ru?.toLowerCase().includes(search.toLowerCase()) ||
    r.name?.en?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Hududlar</h1>
          <p className="text-sm text-[var(--color-muted)]">O'zbekiston viloyatlari va tumanlari — jami: {regions.length}</p>
        </div>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Qidirish..."
          className="input text-sm w-48"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(r => {
          const count = masters.filter(m => m.region === r.id).length
          return (
            <div key={r.id} className="card p-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold">{r.name?.uz}</h3>
                  <p className="text-xs text-[var(--color-muted)]">{r.name?.ru} • {r.name?.en}</p>
                  <div className="flex items-center gap-1 mt-2 text-sm text-[var(--color-accent)]">
                    <Users className="w-3.5 h-3.5" />
                    {count} usta
                  </div>
                </div>
              </div>
              {r.districts && r.districts.length > 0 && (
                <div className="mt-3 pt-3 border-t border-[var(--color-border)] dark:border-[var(--color-dark-border)]">
                  <p className="text-xs text-[var(--color-muted)] mb-1.5">Tumanlar ({r.districts.length}):</p>
                  <div className="flex flex-wrap gap-1">
                    {r.districts.map(d => (
                      <span key={d} className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-[var(--color-dark-border)] text-[var(--color-muted)]">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
      {filtered.length === 0 && <div className="card p-12 text-center text-[var(--color-muted)]">Hudud topilmadi</div>}
    </div>
  )
}
