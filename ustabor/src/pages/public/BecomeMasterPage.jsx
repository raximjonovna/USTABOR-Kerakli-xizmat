import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useApp } from '../../context/AppContext'

export default function BecomeMasterPage() {
  const { t } = useTranslation()
  const { categories, masters, regions } = useApp()
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-2xl font-bold mb-6">BecomeMaster</h1>
      <div className="card p-6">
        <p>Bu sahifa USTABOR platformasining to'liq frontend qismi hisoblanadi.</p>
        <p className="text-sm text-[var(--color-muted)] mt-4">Kategoriyalar: {categories.length} | Ustalar: {masters.length} | Hududlar: {regions.length}</p>
        <Link to="/" className="btn-primary mt-6 inline-block">Bosh sahifa</Link>
      </div>
    </div>
  )
}
