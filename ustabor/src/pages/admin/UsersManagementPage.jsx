import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { Search, Trash2, Shield, User } from 'lucide-react'

export default function UsersManagementPage() {
  const { users, updateUsers } = useApp()
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('')

  const filtered = users.filter(u => {
    const matchSearch = !search || u.name?.toLowerCase().includes(search.toLowerCase()) || u.email?.toLowerCase().includes(search.toLowerCase())
    const matchRole = !roleFilter || u.role === roleFilter
    return matchSearch && matchRole
  })

  const removeUser = (id) => {
    if (!confirm('Foydalanuvchini o\'chirishni tasdiqlaysizmi?')) return
    updateUsers(users.filter(u => u.id !== id))
  }

  const roleBadge = (role) => {
    const map = {
      admin: 'bg-red-100 text-red-700',
      moderator: 'bg-purple-100 text-purple-700',
      master: 'bg-emerald-100 text-emerald-700',
      customer: 'bg-blue-100 text-blue-700',
    }
    return map[role] || 'bg-gray-100 text-gray-700'
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Foydalanuvchilar</h1>
          <p className="text-sm text-[var(--color-muted)]">Jami: {users.length}</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Qidirish..." className="input pl-9 text-sm w-48" />
          </div>
          <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} className="input text-sm w-auto">
            <option value="">Barcha rollar</option>
            <option value="admin">Admin</option>
            <option value="moderator">Moderator</option>
            <option value="master">Usta</option>
            <option value="customer">Mijoz</option>
          </select>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)] bg-gray-50 dark:bg-[var(--color-dark-border)]/50">
                <th className="text-left px-4 py-3 font-medium">Foydalanuvchi</th>
                <th className="text-left px-4 py-3 font-medium">Email / Login</th>
                <th className="text-left px-4 py-3 font-medium">Telefon</th>
                <th className="text-left px-4 py-3 font-medium">Rol</th>
                <th className="text-left px-4 py-3 font-medium">Holat</th>
                <th className="text-right px-4 py-3 font-medium">Amallar</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id} className="border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)] hover:bg-gray-50 dark:hover:bg-[var(--color-dark-border)]/30">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent)] flex items-center justify-center font-semibold text-sm">
                        {u.name?.charAt(0) || 'U'}
                      </div>
                      <span className="font-medium">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[var(--color-muted)]">{u.email}</td>
                  <td className="px-4 py-3 text-[var(--color-muted)]">{u.phone || '—'}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${roleBadge(u.role)}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${u.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
                      {u.status || 'active'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {u.role !== 'admin' && (
                      <button onClick={() => removeUser(u.id)} className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="p-12 text-center text-[var(--color-muted)]">Foydalanuvchi topilmadi</div>
        )}
      </div>
    </div>
  )
}
