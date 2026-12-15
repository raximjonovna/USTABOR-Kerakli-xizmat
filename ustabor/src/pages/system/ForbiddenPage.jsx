import { Link } from 'react-router-dom'
export default function ForbiddenPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-7xl font-bold text-red-500 mb-4">403</h1>
        <p className="text-xl mb-2">Ruxsat yo'q</p>
        <p className="text-[var(--color-muted)] mb-6">Bu sahifaga kirish huquqingiz yo'q.</p>
        <Link to="/" className="btn-primary">Bosh sahifa</Link>
      </div>
    </div>
  )
}
