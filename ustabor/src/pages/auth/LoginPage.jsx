import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useApp } from '../../context/AppContext'

export default function LoginPage() {
  const { t } = useTranslation()
  const { login } = useApp()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const result = login(email.trim(), password)
    setLoading(false)
    if (result.success) {
      const role = result.user.role
      if (role === 'admin') navigate('/admin')
      else if (role === 'moderator') navigate('/moderator')
      else if (role === 'master') navigate('/master')
      else navigate('/customer')
    } else {
      setError(result.error || t('common.error'))
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="card p-8">
          <h1 className="text-2xl font-bold text-center mb-2">{t('auth.loginTitle')}</h1>
          <p className="text-center text-sm text-[var(--color-muted)] mb-6">
            Demo: ezoza2010 / 201026
          </p>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">{t('auth.email')}</label>
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
                placeholder="email@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">{t('auth.password')}</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input"
                placeholder="••••••••"
              />
            </div>
            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-sm text-[var(--color-accent)] hover:underline">
                {t('auth.forgotPassword')}
              </Link>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading ? t('common.loading') : t('auth.loginBtn')}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[var(--color-muted)]">
            {t('auth.noAccount')}{' '}
            <Link to="/register" className="text-[var(--color-accent)] font-medium hover:underline">
              {t('auth.registerBtn')}
            </Link>
          </p>

          <div className="mt-6 pt-6 border-t border-[var(--color-border)] dark:border-[var(--color-dark-border)]">
            <p className="text-xs text-[var(--color-muted)] text-center mb-2">Demo hisoblar:</p>
            <div className="text-xs space-y-1 text-[var(--color-muted)]">
              <p>Admin: ezoza2010 / 201026</p>
              <p>Moderator: moderator@ustabor.uz / mod123</p>
              <p>Mijoz: mijoz@example.com / customer123</p>
              <p>Usta: santexnik@ustabor.uz / master123</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
