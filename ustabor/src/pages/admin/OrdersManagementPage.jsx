import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { Search } from 'lucide-react'

const statusColors = {
  NEW: 'bg-blue-100 text-blue-700',
  PENDING: 'bg-amber-100 text-amber-700',
  ACCEPTED: 'bg-emerald-100 text-emerald-700',
  REJECTED: 'bg-red-100 text-red-700',
  IN_PROGRESS: 'bg-purple-100 text-purple-700',
  COMPLETED: 'bg-green-100 text-green-700',
  CANCELLED: 'bg-gray-100 text-gray-600',
}

export default function OrdersManagementPage() {
  const { orders, masters, updateOrderStatus } = useApp()
  const [statusFilter, setStatusFilter] = useState('')
  const [search, setSearch] = useState('')

  const filtered = orders
    .filter(o => !statusFilter || o.status === statusFilter)
    .filter(o => !search || o.serviceName?.toLowerCase().includes(search.toLowerCase()) || o.description?.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Buyurtmalar</h1>
          <p className="text-sm text-[var(--color-muted)]">Jami: {orders.length}</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Qidirish..." className="input pl-9 text-sm w-48" />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="input text-sm w-auto">
            <option value="">Barcha statuslar</option>
            {Object.keys(statusColors).map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map(o => {
          const master = masters.find(m => m.id === o.masterId)
          return (
            <div key={o.id} className="card p-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold">{o.serviceName}</h3>
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${statusColors[o.status] || 'bg-gray-100'}`}>{o.status}</span>
                  </div>
                  <p className="text-sm text-[var(--color-muted)] mt-1 line-clamp-1">{o.description}</p>
                  <p className="text-xs text-[var(--color-muted)] mt-1">
                    Usta: {master?.name || '—'} • {o.date} {o.time} • {o.address}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <select
                    value={o.status}
                    onChange={e => updateOrderStatus(o.id, e.target.value)}
                    className="input text-xs py-1.5 w-auto"
                  >
                    {Object.keys(statusColors).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>
          )
        })}
        {filtered.length === 0 && <div className="card p-12 text-center text-[var(--color-muted)]">Buyurtma topilmadi</div>}
      </div>
    </div>
  )
}
