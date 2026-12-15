import { useMemo } from 'react'
import { useApp } from '../../context/AppContext'
import {
  Users, Shield, ShoppingBag, Tag, Star, TrendingUp,
  CheckCircle, XCircle, Clock, AlertTriangle
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area, Legend
} from 'recharts'

const COLORS = ['#16A085', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4']

export default function AnalyticsPage() {
  const { users, masters, orders, categories, reviews, regions } = useApp()

  const stats = useMemo(() => {
    const totalUsers = users.length
    const totalMasters = masters.length
    const totalOrders = orders.length
    const completed = orders.filter(o => o.status === 'COMPLETED').length
    const cancelled = orders.filter(o => o.status === 'CANCELLED' || o.status === 'REJECTED').length
    const active = orders.filter(o => !['COMPLETED','CANCELLED','REJECTED'].includes(o.status)).length
    const verified = masters.filter(m => m.verified).length
    const avgRating = masters.length
      ? (masters.reduce((s, m) => s + (m.rating || 0), 0) / masters.length).toFixed(1)
      : '0'

    return { totalUsers, totalMasters, totalOrders, completed, cancelled, active, verified, avgRating }
  }, [users, masters, orders])

  const statusData = useMemo(() => [
    { name: 'Yangi', value: orders.filter(o => o.status === 'NEW').length, color: '#3b82f6' },
    { name: 'Kutilmoqda', value: orders.filter(o => o.status === 'PENDING').length, color: '#f59e0b' },
    { name: 'Qabul qilingan', value: orders.filter(o => o.status === 'ACCEPTED').length, color: '#16A085' },
    { name: 'Jarayonda', value: orders.filter(o => o.status === 'IN_PROGRESS').length, color: '#8b5cf6' },
    { name: 'Yakunlangan', value: orders.filter(o => o.status === 'COMPLETED').length, color: '#10b981' },
    { name: 'Bekor/Rad', value: orders.filter(o => ['CANCELLED','REJECTED'].includes(o.status)).length, color: '#ef4444' },
  ].filter(d => d.value > 0), [orders])

  const categoryData = useMemo(() => {
    return categories
      .map(c => ({
        name: c.name?.uz || c.id,
        ustalar: masters.filter(m => m.specialty === c.id || m.categories?.includes(c.id)).length,
        buyurtmalar: orders.filter(o => o.categoryId === c.id).length,
      }))
      .filter(c => c.ustalar > 0 || c.buyurtmalar > 0)
      .sort((a, b) => b.ustalar - a.ustalar)
      .slice(0, 8)
  }, [categories, masters, orders])

  const regionData = useMemo(() => {
    return regions
      .map(r => ({
        name: r.name?.uz || r.id,
        ustalar: masters.filter(m => m.region === r.id).length,
      }))
      .filter(r => r.ustalar > 0)
      .sort((a, b) => b.ustalar - a.ustalar)
      .slice(0, 8)
  }, [regions, masters])

  // Simulated daily orders for last 7 days
  const dailyData = useMemo(() => {
    const days = ['Du', 'Se', 'Cho', 'Pa', 'Ju', 'Sha', 'Ya']
    return days.map((day, i) => ({
      day,
      buyurtmalar: Math.max(0, orders.length - 3 + Math.floor(Math.random() * 5) + (i % 3)),
      yangi: Math.floor(Math.random() * 4) + 1,
    }))
  }, [orders.length])

  // User growth simulation
  const growthData = useMemo(() => [
    { oy: 'Yan', foydalanuvchi: 2, usta: 1 },
    { oy: 'Fev', foydalanuvchi: 4, usta: 2 },
    { oy: 'Mar', foydalanuvchi: 6, usta: 3 },
    { oy: 'Apr', foydalanuvchi: 8, usta: 4 },
    { oy: 'May', foydalanuvchi: users.length, usta: masters.length },
  ], [users.length, masters.length])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Analitika</h1>
          <p className="text-sm text-[var(--color-muted)] mt-1">Platforma statistikasi va grafiklar</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-5 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-20 h-20 bg-blue-500/10 rounded-bl-full" />
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-500/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.totalUsers}</p>
              <p className="text-xs text-[var(--color-muted)]">Foydalanuvchilar</p>
            </div>
          </div>
        </div>
        <div className="card p-5 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-20 h-20 bg-emerald-500/10 rounded-bl-full" />
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.totalMasters}</p>
              <p className="text-xs text-[var(--color-muted)]">Ustalar ({stats.verified} tasdiqlangan)</p>
            </div>
          </div>
        </div>
        <div className="card p-5 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-20 h-20 bg-amber-500/10 rounded-bl-full" />
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-500/10 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.totalOrders}</p>
              <p className="text-xs text-[var(--color-muted)]">Buyurtmalar ({stats.active} faol)</p>
            </div>
          </div>
        </div>
        <div className="card p-5 relative overflow-hidden">
          <div className="absolute right-0 top-0 w-20 h-20 bg-purple-500/10 rounded-bl-full" />
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-purple-500/10 flex items-center justify-center">
              <Star className="w-5 h-5 text-purple-500" />
            </div>
            <div>
              <p className="text-2xl font-bold">{stats.avgRating}</p>
              <p className="text-xs text-[var(--color-muted)]">O‘rtacha reyting</p>
            </div>
          </div>
        </div>
      </div>

      {/* Second row stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="card p-4 flex items-center gap-3">
          <CheckCircle className="w-8 h-8 text-emerald-500 shrink-0" />
          <div>
            <p className="text-lg font-bold">{stats.completed}</p>
            <p className="text-xs text-[var(--color-muted)]">Yakunlangan</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <Clock className="w-8 h-8 text-amber-500 shrink-0" />
          <div>
            <p className="text-lg font-bold">{stats.active}</p>
            <p className="text-xs text-[var(--color-muted)]">Faol buyurtma</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <XCircle className="w-8 h-8 text-red-500 shrink-0" />
          <div>
            <p className="text-lg font-bold">{stats.cancelled}</p>
            <p className="text-xs text-[var(--color-muted)]">Bekor / Rad</p>
          </div>
        </div>
        <div className="card p-4 flex items-center gap-3">
          <Tag className="w-8 h-8 text-blue-500 shrink-0" />
          <div>
            <p className="text-lg font-bold">{categories.length}</p>
            <p className="text-xs text-[var(--color-muted)]">Kategoriyalar</p>
          </div>
        </div>
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h3 className="font-semibold mb-1">Kunlik buyurtmalar</h3>
          <p className="text-xs text-[var(--color-muted)] mb-4">Oxirgi 7 kun</p>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={dailyData}>
              <defs>
                <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#16A085" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#16A085" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Area type="monotone" dataKey="buyurtmalar" stroke="#16A085" fill="url(#colorOrders)" strokeWidth={2} />
              <Line type="monotone" dataKey="yangi" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold mb-1">Buyurtma statuslari</h3>
          <p className="text-xs text-[var(--color-muted)] mb-4">Joriy taqsimot</p>
          {statusData.length === 0 ? (
            <div className="h-[260px] flex items-center justify-center text-[var(--color-muted)] text-sm">Ma'lumot yo'q</div>
          ) : (
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={90}
                  paddingAngle={3}
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {statusData.map((entry, i) => (
                    <Cell key={i} fill={entry.color || COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h3 className="font-semibold mb-1">Kategoriya bo‘yicha</h3>
          <p className="text-xs text-[var(--color-muted)] mb-4">Ustalar soni</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={categoryData} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="ustalar" fill="#16A085" radius={[0, 4, 4, 0]} name="Ustalar" />
              <Bar dataKey="buyurtmalar" fill="#3b82f6" radius={[0, 4, 4, 0]} name="Buyurtmalar" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5">
          <h3 className="font-semibold mb-1">Foydalanuvchilar o‘sishi</h3>
          <p className="text-xs text-[var(--color-muted)] mb-4">Oylik dinamika</p>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="oy" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="foydalanuvchi" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} name="Foydalanuvchi" />
              <Line type="monotone" dataKey="usta" stroke="#16A085" strokeWidth={2} dot={{ r: 4 }} name="Usta" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Region chart */}
      {regionData.length > 0 && (
        <div className="card p-5">
          <h3 className="font-semibold mb-1">Hududlar bo‘yicha ustalar</h3>
          <p className="text-xs text-[var(--color-muted)] mb-4">Eng ko‘p usta joylashgan viloyatlar</p>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={regionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="ustalar" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Ustalar" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}
