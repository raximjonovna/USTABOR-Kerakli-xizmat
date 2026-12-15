import { useApp } from '../../context/AppContext'

export default function NotificationsPage() {
  const { currentUser, masters } = useApp()
  const master = masters.find(m => m.email === currentUser?.email) || masters[0]
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Notifications</h1>
      <div className="card p-6">
        <p className="text-sm text-[var(--color-muted)] mb-4">Usta: {master?.name || currentUser?.name}</p>
        <p>Bu sahifa frontend simulyatsiyasi asosida ishlaydi. Ma'lumotlar LocalStorage orqali saqlanadi va yangilanadi.</p>
      </div>
    </div>
  )
}
