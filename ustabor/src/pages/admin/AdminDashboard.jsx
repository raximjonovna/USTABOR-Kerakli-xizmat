import { useApp } from '../../context/AppContext'
import { Users, Shield, ShoppingBag, Tag, Star, AlertTriangle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

export default function AdminDashboard() {
  const { users, masters, orders, categories, reviews, clearDemoData } = useApp()
  const activeOrders = orders.filter(o => !['COMPLETED','CANCELLED','REJECTED'].includes(o.status)).length
  const completed = orders.filter(o => o.status === 'COMPLETED').length
  const cancelled = orders.filter(o => o.status === 'CANCELLED').length

  const statusData = [
    { name: 'Yangi', value: orders.filter(o => o.status === 'NEW').length },
    { name: 'Qabul', value: orders.filter(o => o.status === 'ACCEPTED').length },
    { name: 'Jarayon', value: orders.filter(o => o.status === 'IN_PROGRESS').length },
    { name: 'Yakun', value: completed },
    { name: 'Bekor', value: cancelled },
  ]
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#16A085', '#ef4444']

  const dailyData = [
    { day: 'Du', orders: 4 }, { day: 'Se', orders: 7 }, { day: 'Cho', orders: 5 },
    { day: 'Pa', orders: 9 }, { day: 'Ju', orders: 6 }, { day: 'Sha', orders: 3 }, { day: 'Ya', orders: 2 },
  ]

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <button onClick={() => { if(confirm("Barcha demo ma'lumotlar tozalanadi. Davom etasizmi?")) clearDemoData() }} className="btn-danger text-xs">Demo ma'lumotlarni tozalash</button>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card p-5"><Users className="w-7 h-7 text-blue-500 mb-2" /><p className="text-2xl font-bold">{users.length}</p><p className="text-xs text-[var(--color-muted)]">Foydalanuvchilar</p></div>
        <div className="card p-5"><Shield className="w-7 h-7 text-[var(--color-accent)] mb-2" /><p className="text-2xl font-bold">{masters.length}</p><p className="text-xs text-[var(--color-muted)]">Ustalar</p></div>
        <div className="card p-5"><ShoppingBag className="w-7 h-7 text-amber-500 mb-2" /><p className="text-2xl font-bold">{orders.length}</p><p className="text-xs text-[var(--color-muted)]">Buyurtmalar ({activeOrders} faol)</p></div>
        <div className="card p-5"><Tag className="w-7 h-7 text-purple-500 mb-2" /><p className="text-2xl font-bold">{categories.length}</p><p className="text-xs text-[var(--color-muted)]">Kategoriyalar</p></div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="card p-5">
          <h3 className="font-semibold mb-4">Kunlik buyurtmalar</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={dailyData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="day" /><YAxis /><Tooltip /><Bar dataKey="orders" fill="#16A085" radius={[4,4,0,0]} /></BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card p-5">
          <h3 className="font-semibold mb-4">Buyurtma statuslari</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart><Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>{statusData.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]} />)}</Pie><Tooltip /></PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link to="/admin/users" className="btn-secondary text-sm">Foydalanuvchilar</Link>
        <Link to="/admin/masters" className="btn-secondary text-sm">Ustalar</Link>
        <Link to="/admin/categories" className="btn-secondary text-sm">Kategoriyalar</Link>
        <Link to="/admin/orders" className="btn-secondary text-sm">Buyurtmalar</Link>
        <Link to="/admin/analytics" className="btn-secondary text-sm">Analitika</Link>
      </div>
    </div>
  )
}
