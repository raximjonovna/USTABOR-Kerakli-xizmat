import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function NotFoundPage() {
  const { t } = useTranslation()
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-7xl font-bold text-[var(--color-accent)] mb-4">404</h1>
        <p className="text-xl font-medium mb-2">Sahifa topilmadi</p>
        <p className="text-[var(--color-muted)] mb-8">Siz qidirayotgan sahifa mavjud emas.</p>
        <Link to="/" className="btn-primary">
          {t('nav.home')}
        </Link>
      </div>
    </div>
  )
}
