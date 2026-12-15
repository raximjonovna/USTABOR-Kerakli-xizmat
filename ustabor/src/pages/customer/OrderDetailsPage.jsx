import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useApp } from '../../context/AppContext'

export default function OrderDetailsPage() {
  const { id } = useParams()
  const { t } = useTranslation()
  const { orders, masters, updateOrderStatus, currentUser } = useApp()
  const order = orders.find(o => o.id === id)
  const master = masters.find(m => m.id === order?.masterId)

  if (!order || order.customerId !== currentUser?.id) {
    return <div className="text-center py-12"><p>Buyurtma topilmadi</p><Link to="/customer/orders" className="btn-primary mt-4 inline-block">Orqaga</Link></div>
  }

  return (
    <div className="max-w-2xl">
      <Link to="/customer/orders" className="text-sm text-[var(--color-accent)] mb-4 inline-block">← Orqaga</Link>
      <div className="card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold">{order.serviceName}</h1>
          <span className="badge-info">{t(`orders.status.${order.status}`)}</span>
        </div>
        <p className="text-sm">{order.description}</p>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div><span className="text-[var(--color-muted)]">Usta:</span> {master?.name || '—'}</div>
          <div><span className="text-[var(--color-muted)]">Sana:</span> {order.date} {order.time}</div>
          <div><span className="text-[var(--color-muted)]">Manzil:</span> {order.address}</div>
          <div><span className="text-[var(--color-muted)]">Budjet:</span> {order.budget ? `${order.budget.toLocaleString()} so'm` : '—'}</div>
        </div>
        {['NEW', 'PENDING'].includes(order.status) && (
          <button onClick={() => updateOrderStatus(order.id, 'CANCELLED')} className="btn-danger text-sm">Buyurtmani bekor qilish</button>
        )}
      </div>
    </div>
  )
}
