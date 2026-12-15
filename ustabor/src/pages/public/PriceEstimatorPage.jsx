import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useApp } from '../../context/AppContext'

export default function PriceEstimatorPage() {
  const { i18n } = useTranslation()
  const { categories } = useApp()
  const lang = i18n.language || 'uz'
  const [cat, setCat] = useState('')
  const [qty, setQty] = useState(1)
  const [extra, setExtra] = useState(false)

  const basePrices = {
    plumbing: 80000, electrician: 70000, ac: 150000, furniture: 120000,
    construction: 200000, painter: 90000, carpenter: 100000, computer: 60000,
  }
  const base = basePrices[cat] || 100000
  const total = base * qty * (extra ? 1.3 : 1)

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-6">Taxminiy narx hisoblash</h1>
      <div className="card p-6 space-y-4">
        <div>
          <label className="text-sm font-medium">Xizmat turi</label>
          <select value={cat} onChange={e => setCat(e.target.value)} className="input mt-1">
            <option value="">Tanlang</option>
            {categories.filter(c => c.active).map(c => <option key={c.id} value={c.id}>{c.name[lang]}</option>)}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium">Miqdor / hajm</label>
          <input type="number" min="1" value={qty} onChange={e => setQty(Number(e.target.value) || 1)} className="input mt-1" />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={extra} onChange={e => setExtra(e.target.checked)} />
          Qo'shimcha xizmatlar (+30%)
        </label>
        <div className="pt-4 border-t border-[var(--color-border)]">
          <p className="text-sm text-[var(--color-muted)]">Taxminiy narx:</p>
          <p className="text-3xl font-bold text-[var(--color-accent)]">{total.toLocaleString()} so'm</p>
          <p className="text-xs text-[var(--color-muted)] mt-1">* Bu faqat taxminiy hisob. Aniq narx usta bilan kelishiladi.</p>
        </div>
      </div>
    </div>
  )
}
