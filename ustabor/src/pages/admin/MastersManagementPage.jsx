import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { Search, Shield, ShieldOff, Star, Trash2 } from 'lucide-react'

export default function MastersManagementPage() {
  const { masters, updateMasters, categories } = useApp()
  const [search, setSearch] = useState('')

  const filtered = masters.filter(m =>
    !search || m.name?.toLowerCase().includes(search.toLowerCase()) || m.email?.toLowerCase().includes(search.toLowerCase())
  )

  const toggleVerify = (id) => {
    updateMasters(masters.map(m => m.id === id ? { ...m, verified: !m.verified } : m))
  }

  const remove = (id) => {
    if (!confirm('Ustani o\'chirishni tasdiqlaysizmi?')) return
    updateMasters(masters.filter(m => m.id !== id))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Ustalar</h1>
          <p className="text-sm text-[var(--color-muted)]">Jami: {masters.length} • Tasdiqlangan: {masters.filter(m => m.verified).length}</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Qidirish..." className="input pl-9 text-sm w-56" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(m => (
          <div key={m.id} className="card p-5">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent)] flex items-center justify-center font-bold text-lg shrink-0">
                {m.name?.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold truncate">{m.name}</h3>
                  {m.verified && <Shield className="w-4 h-4 text-[var(--color-accent)] shrink-0" />}
                </div>
                <p className="text-xs text-[var(--color-muted)]">{categories.find(c => c.id === m.specialty)?.name?.uz || m.specialty}</p>
                <div className="flex items-center gap-2 mt-1 text-sm">
                  <span className="flex items-center gap-1 text-amber-500"><Star className="w-3.5 h-3.5 fill-current" /> {m.rating}</span>
                  <span className="text-[var(--color-muted)]">{m.experience} yil</span>
                </div>
                <p className="text-xs text-[var(--color-muted)] mt-1">{m.email}</p>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button onClick={() => toggleVerify(m.id)} className={`btn text-xs py-1.5 flex-1 ${m.verified ? 'btn-secondary' : 'btn-primary'}`}>
                {m.verified ? <><ShieldOff className="w-3.5 h-3.5" /> Bekor qilish</> : <><Shield className="w-3.5 h-3.5" /> Tasdiqlash</>}
              </button>
              <button onClick={() => remove(m.id)} className="btn-danger text-xs py-1.5 px-3">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
      {filtered.length === 0 && <div className="card p-12 text-center text-[var(--color-muted)]">Usta topilmadi</div>}
    </div>
  )
}
