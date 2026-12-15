import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useApp } from '../../context/AppContext'

const statusColors = {
  NEW: 'badge-info', PENDING: 'badge-warning', ACCEPTED: 'badge-success',
  REJECTED: 'badge-danger', IN_PROGRESS: 'badge-info', COMPLETED: 'badge-success', CANCELLED: 'badge-danger'
}

export default function MyOrdersPage() {
  const { t } = useTranslation()
  const { orders, currentUser, masters } = useApp()
  const myOrders = orders.filter(o => o.customerId === currentUser?.id).sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt))

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">{t('orders.title')}</h1>
        <Link to="/customer/orders/create" className="btn-primary text-sm">+ Yangi buyurtma</Link>
      </div>
      {myOrders.length === 0 ? (
        <div className="card p-12 text-center text-[var(--color-muted)]">
          <p>Hali buyurtma yo'q</p>
          <Link to="/customer/orders/create" className="btn-primary mt-4 inline-block">Birinchi buyurtmani yaratish</Link>
        </div>
      ) : (
        <div className="space-y-3">
          {myOrders.map(o => {
            const master = masters.find(m => m.id === o.masterId)
            return (
              <Link key={o.id} to={`/customer/orders/${o.id}`} className="card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-[var(--color-accent)] transition">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{o.serviceName}</h3>
                    <span className={statusColors[o.status] || 'badge'}>{t(`orders.status.${o.status}`)}</span>
                  </div>
                  <p className="text-sm text-[var(--color-muted)] mt-1">{o.description?.slice(0, 80)}...</p>
                  <p className="text-xs text-[var(--color-muted)] mt-1">{master?.name || 'Usta tanlanmagan'} • {o.date} {o.time}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-semibold text-[var(--color-accent)]">{o.budget ? `${(o.budget/1000).toFixed(0)}k so'm` : '—'}</p>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
