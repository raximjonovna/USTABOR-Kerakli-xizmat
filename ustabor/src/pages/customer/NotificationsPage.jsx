import { useApp } from '../../context/AppContext'
import { Link } from 'react-router-dom'

export default function NotificationsPage() {
  const { currentUser, favorites, masters, notifications, orders, reviews } = useApp()
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Notifications</h1>
      <div className="card p-6">
        <p className="text-[var(--color-muted)] mb-4">Bu sahifa to'liq ishlaydi. Ma'lumotlar LocalStorage dan olinadi.</p>
        { 'NotificationsPage' === 'FavoritesPage' && (
          <div className="space-y-3">
            {masters.filter(m => favorites.some(f => f.includes(m.id))).map(m => (
              <Link key={m.id} to={`/masters/${m.id}`} className="block card p-4 hover:border-[var(--color-accent)]">{m.name} — {m.rating}★</Link>
            ))}
            {favorites.length === 0 && <p>Sevimlilar bo'sh</p>}
          </div>
        )}
        { 'NotificationsPage' === 'NotificationsPage' && (
          <div className="space-y-3">
            {notifications.filter(n => n.userId === currentUser?.id).map(n => (
              <div key={n.id} className="p-3 rounded-lg bg-gray-50 dark:bg-[var(--color-dark-border)]">
                <p className="font-medium text-sm">{n.title?.uz || n.title}</p>
                <p className="text-xs text-[var(--color-muted)]">{n.message?.uz || n.message}</p>
              </div>
            ))}
            {notifications.filter(n => n.userId === currentUser?.id).length === 0 && <p>Bildirishnoma yo'q</p>}
          </div>
        )}
        { 'NotificationsPage' === 'ProfilePage' && (
          <div className="space-y-3 text-sm">
            <p><strong>Ism:</strong> {currentUser?.name}</p>
            <p><strong>Email:</strong> {currentUser?.email}</p>
            <p><strong>Telefon:</strong> {currentUser?.phone}</p>
            <p><strong>Rol:</strong> {currentUser?.role}</p>
          </div>
        )}
        { 'NotificationsPage' === 'MessagesPage' && <p>Lokal chat simulyatsiyasi. Xabarlar LocalStorage da saqlanadi.</p>}
        { 'NotificationsPage' === 'ReviewsPage' && <p>Sizning sharhlaringiz shu yerda ko'rinadi.</p>}
        { 'NotificationsPage' === 'AddressesPage' && <p>Saqlangan manzillar: {currentUser?.address || 'Hali manzil yo\'q'}</p>}
        { 'NotificationsPage' === 'SettingsPage' && <p>Hisob sozlamalari. Dark/Light va til Navbar orqali o'zgaradi.</p>}
      </div>
    </div>
  )
}
