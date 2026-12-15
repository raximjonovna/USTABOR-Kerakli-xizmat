import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useApp } from '../../context/AppContext'

export default function RegisterPage() {
  const { t } = useTranslation()
  const { register } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'customer',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirmPassword) {
      setError('Parollar mos kelmadi')
      return
    }
    if (form.password.length < 6) {
      setError('Parol kamida 6 belgidan iborat bo\'lishi kerak')
      return
    }
    setLoading(true)
    const result = register({
      name: form.name,
      email: form.email.trim(),
      phone: form.phone,
      password: form.password,
      role: form.role,
    })
    setLoading(false)
    if (result.success) {
      if (form.role === 'master') navigate('/master')
      else navigate('/customer')
    } else {
      setError(result.error || t('common.error'))
    }
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="card p-8">
          <h1 className="text-2xl font-bold text-center mb-6">{t('auth.registerTitle')}</h1>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">{t('auth.name')}</label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">{t('auth.email')}</label>
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">{t('auth.phone')}</label>
              <input
                type="tel"
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                className="input"
                placeholder="+998 XX XXX XX XX"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">{t('auth.selectRole')}</label>
              <select name="role" value={form.role} onChange={handleChange} className="input">
                <option value="customer">{t('auth.customer')}</option>
                <option value="master">{t('auth.master')}</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">{t('auth.password')}</label>
              <input
                type="password"
                name="password"
                required
                value={form.password}
                onChange={handleChange}
                className="input"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">{t('auth.confirmPassword')}</label>
              <input
                type="password"
                name="confirmPassword"
                required
                value={form.confirmPassword}
                onChange={handleChange}
                className="input"
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full py-3">
              {loading ? t('common.loading') : t('auth.registerBtn')}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[var(--color-muted)]">
            {t('auth.hasAccount')}{' '}
            <Link to="/login" className="text-[var(--color-accent)] font-medium hover:underline">
              {t('auth.loginBtn')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
