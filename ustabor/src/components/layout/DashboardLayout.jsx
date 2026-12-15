import { useState } from 'react'
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  LayoutDashboard, ShoppingBag, Heart, MessageSquare, Bell, User, Settings,
  Wrench, Calendar, Briefcase, DollarSign, Star, Menu, X, LogOut, Home,
  Users, Shield, Tag, Image, BarChart3, Map, FileText, CheckSquare
} from 'lucide-react'
import { useApp } from '../../context/AppContext'

const menus = {
  customer: [
    { to: '/customer', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/customer/orders', icon: ShoppingBag, label: 'Buyurtmalar' },
    { to: '/customer/orders/create', icon: Wrench, label: 'Buyurtma yaratish' },
    { to: '/customer/favorites', icon: Heart, label: 'Sevimlilar' },
    { to: '/customer/messages', icon: MessageSquare, label: 'Xabarlar' },
    { to: '/customer/notifications', icon: Bell, label: 'Bildirishnomalar' },
    { to: '/customer/reviews', icon: Star, label: 'Sharhlarim' },
    { to: '/customer/addresses', icon: Map, label: 'Manzillar' },
    { to: '/customer/profile', icon: User, label: 'Profil' },
    { to: '/customer/settings', icon: Settings, label: 'Sozlamalar' },
  ],
  master: [
    { to: '/master', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/master/orders', icon: ShoppingBag, label: 'Buyurtmalar' },
    { to: '/master/services', icon: Wrench, label: 'Xizmatlarim' },
    { to: '/master/portfolio', icon: Briefcase, label: 'Portfolio' },
    { to: '/master/schedule', icon: Calendar, label: 'Jadval' },
    { to: '/master/earnings', icon: DollarSign, label: 'Daromad' },
    { to: '/master/reviews', icon: Star, label: 'Sharhlar' },
    { to: '/master/messages', icon: MessageSquare, label: 'Xabarlar' },
    { to: '/master/notifications', icon: Bell, label: 'Bildirishnomalar' },
    { to: '/master/profile', icon: User, label: 'Profil' },
    { to: '/master/settings', icon: Settings, label: 'Sozlamalar' },
  ],
  moderator: [
    { to: '/moderator', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/moderator/verification', icon: CheckSquare, label: 'Usta tekshirish' },
    { to: '/moderator/complaints', icon: FileText, label: 'Shikoyatlar' },
    { to: '/moderator/reviews', icon: Star, label: 'Sharh moderatsiya' },
  ],
  admin: [
    { to: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/users', icon: Users, label: 'Foydalanuvchilar' },
    { to: '/admin/masters', icon: Shield, label: 'Ustalar' },
    { to: '/admin/categories', icon: Tag, label: 'Kategoriyalar' },
    { to: '/admin/orders', icon: ShoppingBag, label: 'Buyurtmalar' },
    { to: '/admin/reviews', icon: Star, label: 'Sharhlar' },
    { to: '/admin/promo-codes', icon: Tag, label: 'Promo kodlar' },
    { to: '/admin/banners', icon: Image, label: 'Bannerlar' },
    { to: '/admin/analytics', icon: BarChart3, label: 'Analitika' },
    { to: '/admin/regions', icon: Map, label: 'Hududlar' },
    { to: '/admin/settings', icon: Settings, label: 'Sayt sozlamalari' },
  ],
}

export default function DashboardLayout({ role }) {
  const { currentUser, logout } = useApp()
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const menu = menus[role] || []

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)] dark:bg-[var(--color-dark-bg)] flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white dark:bg-[var(--color-dark-surface)] border-r border-[var(--color-border)] dark:border-[var(--color-dark-border)] transform transition-transform duration-200 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)]">
          <Link to="/" className="flex items-center gap-2 font-bold text-[var(--color-primary)] dark:text-white">
            <span className="w-8 h-8 rounded-lg bg-[var(--color-accent)] text-white flex items-center justify-center text-sm">U</span>
            USTABOR
          </Link>
          <button className="lg:hidden p-1" onClick={() => setSidebarOpen(false)}>
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100vh-8rem)]">
          {menu.map((item) => {
            const active = location.pathname === item.to || (item.to !== `/${role}` && location.pathname.startsWith(item.to))
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
                  active
                    ? 'bg-[var(--color-accent)]/10 text-[var(--color-accent)]'
                    : 'text-[var(--color-muted)] hover:bg-gray-50 dark:hover:bg-[var(--color-dark-border)]'
                }`}
              >
                <item.icon className="w-5 h-5 shrink-0" />
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-[var(--color-border)] dark:border-[var(--color-dark-border)]">
          <button onClick={handleLogout} className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20">
            <LogOut className="w-5 h-5" />
            Chiqish
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 lg:ml-64">
        <header className="sticky top-0 z-20 h-16 bg-white/90 dark:bg-[var(--color-dark-surface)]/90 backdrop-blur border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)] flex items-center justify-between px-4">
          <button className="lg:hidden p-2" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-3 ml-auto">
            <Link to="/" className="text-sm text-[var(--color-muted)] hover:text-[var(--color-accent)] flex items-center gap-1">
              <Home className="w-4 h-4" /> Bosh sahifa
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[var(--color-accent)]/20 text-[var(--color-accent)] flex items-center justify-center font-semibold text-sm">
                {currentUser?.name?.charAt(0) || 'U'}
              </div>
              <span className="text-sm font-medium hidden sm:block">{currentUser?.name}</span>
            </div>
          </div>
        </header>
        <main className="p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
