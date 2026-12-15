import { useState, useEffect } from 'react'
import storage from '../../services/storage'
import { Plus, Trash2, Check, X, Tag } from 'lucide-react'

export default function PromoCodesPage() {
  const [codes, setCodes] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ code: '', discount: 10, type: 'percent', maxUses: 100, active: true, expiresAt: '' })

  useEffect(() => {
    const stored = storage.getPromoCodes()
    if (stored && stored.length > 0) {
      setCodes(stored)
    } else {
      const seed = [
        { id: 'promo-1', code: 'USTABOR10', discount: 10, type: 'percent', maxUses: 100, used: 12, active: true, expiresAt: '2026-12-31' },
        { id: 'promo-2', code: 'YANGI2026', discount: 15000, type: 'fixed', maxUses: 50, used: 5, active: true, expiresAt: '2026-06-30' },
        { id: 'promo-3', code: 'BIRINCHI', discount: 20, type: 'percent', maxUses: 200, used: 45, active: false, expiresAt: '2025-12-31' },
      ]
      setCodes(seed)
      storage.setPromoCodes(seed)
    }
  }, [])

  const save = (list) => {
    setCodes(list)
    storage.setPromoCodes(list)
  }

  const handleSubmit = () => {
    if (!form.code.trim()) return
    save([...codes, {
      id: `promo-${Date.now()}`,
      ...form,
      code: form.code.toUpperCase(),
      used: 0,
      discount: Number(form.discount),
      maxUses: Number(form.maxUses),
    }])
    setForm({ code: '', discount: 10, type: 'percent', maxUses: 100, active: true, expiresAt: '' })
    setShowForm(false)
  }

  const remove = (id) => {
    if (!confirm('Promo kodni o\'chirishni tasdiqlaysizmi?')) return
    save(codes.filter(c => c.id !== id))
  }

  const toggle = (id) => {
    save(codes.map(c => c.id === id ? { ...c, active: !c.active } : c))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Promo kodlar</h1>
          <p className="text-sm text-[var(--color-muted)]">Jami: {codes.length} • Faol: {codes.filter(c => c.active).length}</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary text-sm">
          <Plus className="w-4 h-4" /> Yangi promo
        </button>
      </div>

      {showForm && (
        <div className="card p-5 space-y-4">
          <h3 className="font-semibold">Yangi promo kod</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-[var(--color-muted)]">Kod *</label>
              <input value={form.code} onChange={e => setForm({...form, code: e.target.value.toUpperCase()})} className="input text-sm mt-1 font-mono" placeholder="CHEGIRMA20" />
            </div>
            <div>
              <label className="text-xs text-[var(--color-muted)]">Turi</label>
              <select value={form.type} onChange={e => setForm({...form, type: e.target.value})} className="input text-sm mt-1">
                <option value="percent">Foiz (%)</option>
                <option value="fixed">Belgilangan summa (so'm)</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-[var(--color-muted)]">Chegirma</label>
              <input type="number" value={form.discount} onChange={e => setForm({...form, discount: e.target.value})} className="input text-sm mt-1" />
            </div>
            <div>
              <label className="text-xs text-[var(--color-muted)]">Maksimal foydalanish</label>
              <input type="number" value={form.maxUses} onChange={e => setForm({...form, maxUses: e.target.value})} className="input text-sm mt-1" />
            </div>
            <div>
              <label className="text-xs text-[var(--color-muted)]">Amal qilish muddati</label>
              <input type="date" value={form.expiresAt} onChange={e => setForm({...form, expiresAt: e.target.value})} className="input text-sm mt-1" />
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={handleSubmit} className="btn-primary text-sm"><Check className="w-4 h-4" /> Saqlash</button>
            <button onClick={() => setShowForm(false)} className="btn-secondary text-sm"><X className="w-4 h-4" /> Bekor</button>
          </div>
        </div>
      )}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)] bg-gray-50 dark:bg-[var(--color-dark-border)]/50">
                <th className="text-left px-4 py-3 font-medium">Kod</th>
                <th className="text-left px-4 py-3 font-medium">Chegirma</th>
                <th className="text-left px-4 py-3 font-medium">Foydalanish</th>
                <th className="text-left px-4 py-3 font-medium">Muddati</th>
                <th className="text-left px-4 py-3 font-medium">Holat</th>
                <th className="text-right px-4 py-3 font-medium">Amallar</th>
              </tr>
            </thead>
            <tbody>
              {codes.map(c => (
                <tr key={c.id} className="border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)]">
                  <td className="px-4 py-3">
                    <span className="font-mono font-semibold flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-[var(--color-accent)]" />
                      {c.code}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {c.type === 'percent' ? `${c.discount}%` : `${Number(c.discount).toLocaleString()} so'm`}
                  </td>
                  <td className="px-4 py-3 text-[var(--color-muted)]">{c.used || 0} / {c.maxUses}</td>
                  <td className="px-4 py-3 text-[var(--color-muted)]">{c.expiresAt || '—'}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => toggle(c.id)} className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${c.active ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
                      {c.active ? 'Faol' : 'Nofaol'}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => remove(c.id)} className="p-1.5 rounded-lg text-red-500 hover:bg-red-50">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {codes.length === 0 && <div className="p-12 text-center text-[var(--color-muted)]">Promo kodlar yo'q</div>}
      </div>
    </div>
  )
}
