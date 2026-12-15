import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useApp } from '../../context/AppContext'

export default function CreateOrderPage() {
  const { t, i18n } = useTranslation()
  const { categories, masters, regions, createOrder, currentUser } = useApp()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const lang = i18n.language || 'uz'

  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    categoryId: '',
    masterId: params.get('master') || '',
    description: '',
    region: currentUser?.region || '',
    district: '',
    address: '',
    date: '',
    time: '10:00',
    budget: '',
  })
  const [error, setError] = useState('')

  useEffect(() => {
    if (form.masterId) {
      const m = masters.find(x => x.id === form.masterId)
      if (m) setForm(f => ({ ...f, categoryId: m.specialty, region: m.region }))
    }
  }, [form.masterId, masters])

  const filteredMasters = form.categoryId
    ? masters.filter(m => m.specialty === form.categoryId || m.categories?.includes(form.categoryId))
    : masters

  const districts = regions.find(r => r.id === form.region)?.districts || []

  const handleSubmit = () => {
    if (!form.categoryId || !form.description || !form.region || !form.address || !form.date) {
      setError('Barcha majburiy maydonlarni to\'ldiring')
      return
    }
    const order = createOrder({
      customerId: currentUser.id,
      masterId: form.masterId || null,
      categoryId: form.categoryId,
      serviceName: categories.find(c => c.id === form.categoryId)?.name[lang] || form.categoryId,
      description: form.description,
      region: form.region,
      district: form.district,
      address: form.address,
      date: form.date,
      time: form.time,
      budget: Number(form.budget) || 0,
      images: [],
    })
    navigate(`/customer/orders/${order.id}`)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">{t('orders.create')}</h1>
      {error && <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">{error}</div>}

      <div className="card p-6 space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1">Kategoriya *</label>
          <select value={form.categoryId} onChange={e => setForm({...form, categoryId: e.target.value, masterId: ''})} className="input">
            <option value="">Tanlang</option>
            {categories.filter(c => c.active).map(c => <option key={c.id} value={c.id}>{c.name[lang]}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Usta (ixtiyoriy)</label>
          <select value={form.masterId} onChange={e => setForm({...form, masterId: e.target.value})} className="input">
            <option value="">Avtomatik tanlash / Smart Match</option>
            {filteredMasters.map(m => <option key={m.id} value={m.id}>{m.name} — {m.rating}★ — {(m.priceFrom/1000).toFixed(0)}k dan</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Muammo tavsifi *</label>
          <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="input min-h-[100px]" placeholder="Muammoni batafsil yozing..." />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Viloyat *</label>
            <select value={form.region} onChange={e => setForm({...form, region: e.target.value, district: ''})} className="input">
              <option value="">Tanlang</option>
              {regions.map(r => <option key={r.id} value={r.id}>{r.name[lang]}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Tuman</label>
            <select value={form.district} onChange={e => setForm({...form, district: e.target.value})} className="input">
              <option value="">Tanlang</option>
              {districts.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Manzil *</label>
          <input value={form.address} onChange={e => setForm({...form, address: e.target.value})} className="input" placeholder="Ko'cha, uy, xonadon" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Sana *</label>
            <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} className="input" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Vaqt</label>
            <input type="time" value={form.time} onChange={e => setForm({...form, time: e.target.value})} className="input" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Budjet (so'm)</label>
            <input type="number" value={form.budget} onChange={e => setForm({...form, budget: e.target.value})} className="input" placeholder="100000" />
          </div>
        </div>

        <button onClick={handleSubmit} className="btn-primary w-full py-3">Buyurtmani yuborish</button>
      </div>
    </div>
  )
}
