import { Link } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import { Shield, FileText, Star } from 'lucide-react'

export default function ModeratorDashboard() {
  const { masters, reviews } = useApp()
  const pending = masters.filter(m => !m.verified).length
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Moderator paneli</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="card p-5"><Shield className="w-7 h-7 text-[var(--color-accent)] mb-2" /><p className="text-2xl font-bold">{pending}</p><p className="text-xs text-[var(--color-muted)]">Tekshirish kutilmoqda</p></div>
        <div className="card p-5"><Star className="w-7 h-7 text-amber-500 mb-2" /><p className="text-2xl font-bold">{reviews.length}</p><p className="text-xs text-[var(--color-muted)]">Sharhlar</p></div>
        <div className="card p-5"><FileText className="w-7 h-7 text-red-500 mb-2" /><p className="text-2xl font-bold">0</p><p className="text-xs text-[var(--color-muted)]">Shikoyatlar</p></div>
      </div>
      <div className="flex gap-3">
        <Link to="/moderator/verification" className="btn-primary">Ustalarni tekshirish</Link>
        <Link to="/moderator/reviews" className="btn-secondary">Sharhlar</Link>
        <Link to="/moderator/complaints" className="btn-ghost">Shikoyatlar</Link>
      </div>
    </div>
  )
}
