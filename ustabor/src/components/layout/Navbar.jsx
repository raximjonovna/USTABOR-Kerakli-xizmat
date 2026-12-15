import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Menu, X, Sun, Moon, Globe, User, LogOut, LayoutDashboard } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function Navbar() {
  const { t, i18n } = useTranslation()
  const { currentUser, logout, theme, setTheme, language, setLanguage } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const navigate = useNavigate()

  const changeLang = (lang) => {
    i18n.changeLanguage(lang)
    setLanguage(lang)
    setLangOpen(false)
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/services', label: t('nav.services') },
    { to: '/masters', label: t('nav.masters') },
    { to: '/how-it-works', label: t('nav.howItWorks') },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-[var(--color-dark-surface)]/90 backdrop-blur border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl text-[var(--color-primary)] dark:text-[var(--color-dark-text)]">
            <span className="w-8 h-8 rounded-lg bg-[var(--color-accent)] text-white flex items-center justify-center text-sm font-bold">U</span>
            USTABOR
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm font-medium text-[var(--color-muted)] hover:text-[var(--color-accent)] transition"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/become-master"
              className="text-sm font-medium text-[var(--color-accent)] hover:underline"
            >
              {t('nav.becomeMaster')}
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Language */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[var(--color-dark-border)] transition"
                aria-label="Language"
              >
                <Globe className="w-5 h-5" />
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-[var(--color-dark-surface)] border border-[var(--color-border)] dark:border-[var(--color-dark-border)] rounded-lg shadow-lg py-1 z-50">
                  {['uz', 'ru', 'en'].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => changeLang(lang)}
                      className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 dark:hover:bg-[var(--color-dark-border)] ${
                        language === lang ? 'text-[var(--color-accent)] font-medium' : ''
                      }`}
                    >
                      {lang === 'uz' ? 'O\'zbek' : lang === 'ru' ? 'Русский' : 'English'}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Theme */}
            <button
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[var(--color-dark-border)] transition"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            {/* Auth */}
            {currentUser ? (
              <div className="hidden sm:flex items-center gap-2">
                <Link
                  to={
                    currentUser.role === 'admin'
                      ? '/admin'
                      : currentUser.role === 'moderator'
                      ? '/moderator'
                      : currentUser.role === 'master'
                      ? '/master'
                      : '/customer'
                  }
                  className="btn-ghost text-sm"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  {t('nav.dashboard')}
                </Link>
                <button onClick={handleLogout} className="btn-ghost text-sm">
                  <LogOut className="w-4 h-4" />
                  {t('nav.logout')}
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link to="/register" className="btn-primary text-sm">
                  {t('nav.register')}
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[var(--color-dark-border)]"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden py-4 border-t border-[var(--color-border)] dark:border-[var(--color-dark-border)]">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-[var(--color-dark-border)]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/become-master"
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-sm font-medium text-[var(--color-accent)]"
              >
                {t('nav.becomeMaster')}
              </Link>
              {currentUser ? (
                <>
                  <Link
                    to={
                      currentUser.role === 'admin'
                        ? '/admin'
                        : currentUser.role === 'moderator'
                        ? '/moderator'
                        : currentUser.role === 'master'
                        ? '/master'
                        : '/customer'
                    }
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 rounded-lg text-sm font-medium"
                  >
                    {t('nav.dashboard')}
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout()
                      setMobileOpen(false)
                    }}
                    className="px-3 py-2 rounded-lg text-sm font-medium text-left text-red-500"
                  >
                    {t('nav.logout')}
                  </button>
                </>
              ) : (
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-[var(--color-accent)]"
                >
                  {t('nav.register')}
                </Link>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
