import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { ShoppingBag, Heart, Bell, Star } from 'lucide-react'

export default function CustomerDashboard() {
  const { currentUser, orders, favorites, notifications } = useApp()
  const myOrders = orders.filter(o => o.customerId === currentUser?.id)
  const active = myOrders.filter(o => !['COMPLETED', 'CANCELLED', 'REJECTED'].includes(o.status)).length
  const unread = notifications.filter(n => n.userId === currentUser?.id && !n.read).length

  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Salom, {currentUser?.name}!</h1>
      <p className="text-[var(--color-muted)] mb-8">Mijoz boshqaruv paneli</p>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card p-5"><div className="flex items-center gap-3"><ShoppingBag className="w-8 h-8 text-[var(--color-accent)]" /><div><p className="text-2xl font-bold">{myOrders.length}</p><p className="text-xs text-[var(--color-muted)]">Jami buyurtma</p></div></div></div>
        <div className="card p-5"><div className="flex items-center gap-3"><ShoppingBag className="w-8 h-8 text-amber-500" /><div><p className="text-2xl font-bold">{active}</p><p className="text-xs text-[var(--color-muted)]">Faol</p></div></div></div>
        <div className="card p-5"><div className="flex items-center gap-3"><Heart className="w-8 h-8 text-red-500" /><div><p className="text-2xl font-bold">{favorites.length}</p><p className="text-xs text-[var(--color-muted)]">Sevimlilar</p></div></div></div>
        <div className="card p-5"><div className="flex items-center gap-3"><Bell className="w-8 h-8 text-blue-500" /><div><p className="text-2xl font-bold">{unread}</p><p className="text-xs text-[var(--color-muted)]">Yangi xabar</p></div></div></div>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link to="/customer/orders/create" className="btn-primary">Yangi buyurtma</Link>
        <Link to="/masters" className="btn-secondary">Ustalarni ko'rish</Link>
        <Link to="/customer/orders" className="btn-ghost">Buyurtmalarim</Link>
      </div>
    </div>
  )
}
