import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { ShoppingBag, DollarSign, Star, CheckCircle } from 'lucide-react'

export default function MasterDashboard() {
  const { currentUser, orders, masters, reviews } = useApp()
  const master = masters.find(m => m.email === currentUser?.email || m.userId === currentUser?.id) || masters[0]
  const myOrders = orders.filter(o => o.masterId === master?.id)
  const pending = myOrders.filter(o => o.status === 'PENDING' || o.status === 'NEW').length
  const completed = myOrders.filter(o => o.status === 'COMPLETED').length
  const myReviews = reviews.filter(r => r.masterId === master?.id)

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Salom, {currentUser?.name}!</h1>
      <p className="text-[var(--color-muted)] mb-8">Usta boshqaruv paneli</p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card p-5"><ShoppingBag className="w-8 h-8 text-[var(--color-accent)] mb-2" /><p className="text-2xl font-bold">{myOrders.length}</p><p className="text-xs text-[var(--color-muted)]">Jami buyurtma</p></div>
        <div className="card p-5"><CheckCircle className="w-8 h-8 text-amber-500 mb-2" /><p className="text-2xl font-bold">{pending}</p><p className="text-xs text-[var(--color-muted)]">Kutilmoqda</p></div>
        <div className="card p-5"><DollarSign className="w-8 h-8 text-green-500 mb-2" /><p className="text-2xl font-bold">{completed}</p><p className="text-xs text-[var(--color-muted)]">Yakunlangan</p></div>
        <div className="card p-5"><Star className="w-8 h-8 text-amber-500 mb-2" /><p className="text-2xl font-bold">{master?.rating || '—'}</p><p className="text-xs text-[var(--color-muted)]">Reyting ({myReviews.length})</p></div>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link to="/master/orders" className="btn-primary">Buyurtmalarni ko'rish</Link>
        <Link to="/master/services" className="btn-secondary">Xizmatlarim</Link>
        <Link to="/master/earnings" className="btn-ghost">Daromad</Link>
      </div>
    </div>
  )
}
