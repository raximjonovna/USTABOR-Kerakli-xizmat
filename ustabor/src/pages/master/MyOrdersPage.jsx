import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useApp } from '../../context/AppContext'

export default function MasterOrdersPage() {
  const { t } = useTranslation()
  const { orders, masters, currentUser, updateOrderStatus } = useApp()
  const master = masters.find(m => m.email === currentUser?.email || m.userId === currentUser?.id) || masters[0]
  const myOrders = orders.filter(o => o.masterId === master?.id || (!o.masterId && o.status === 'NEW')).sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt))

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Buyurtmalar</h1>
      {myOrders.length === 0 ? (
        <div className="card p-12 text-center text-[var(--color-muted)]">Hozircha buyurtma yo'q</div>
      ) : (
        <div className="space-y-3">
          {myOrders.map(o => (
            <div key={o.id} className="card p-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="font-semibold">{o.serviceName}</h3>
                  <p className="text-sm text-[var(--color-muted)]">{o.description?.slice(0,100)}</p>
                  <p className="text-xs mt-1">{o.date} {o.time} • {o.address}</p>
                </div>
                <div className="flex flex-col sm:items-end gap-2">
                  <span className="badge-info">{t(`orders.status.${o.status}`)}</span>
                  {(o.status === 'NEW' || o.status === 'PENDING') && (
                    <div className="flex gap-2">
                      <button onClick={() => updateOrderStatus(o.id, 'ACCEPTED')} className="btn-primary text-xs py-1.5">Qabul qilish</button>
                      <button onClick={() => updateOrderStatus(o.id, 'REJECTED')} className="btn-danger text-xs py-1.5">Rad etish</button>
                    </div>
                  )}
                  {o.status === 'ACCEPTED' && (
                    <button onClick={() => updateOrderStatus(o.id, 'IN_PROGRESS')} className="btn-primary text-xs py-1.5">Boshlash</button>
                  )}
                  {o.status === 'IN_PROGRESS' && (
                    <button onClick={() => updateOrderStatus(o.id, 'COMPLETED')} className="btn-primary text-xs py-1.5">Yakunlash</button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
