import { useState, useEffect } from 'react'
import { useApp } from '../../context/AppContext'
import storage from '../../services/storage'
import { Plus, Pencil, Trash2, Eye, EyeOff, Check, X } from 'lucide-react'

export default function BannersPage() {
  const [banners, setBanners] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ title: '', subtitle: '', link: '', active: true, color: '#16A085' })

  useEffect(() => {
    const stored = storage.getBanners()
    if (stored && stored.length > 0) {
      setBanners(stored)
    } else {
      const seed = [
        { id: 'ban-1', title: 'Kerakli ustani toping!', subtitle: 'O\'zbekiston bo\'ylab ishonchli ustalarni qidiring', link: '/masters', active: true, color: '#16A085' },
        { id: 'ban-2', title: 'Usta bo\'ling', subtitle: 'Platformaga qo\'shiling va buyurtmalar oling', link: '/become-master', active: true, color: '#183B56' },
        { id: 'ban-3', title: 'Yangi yil chegirmasi', subtitle: 'Birinchi buyurtmaga 10% chegirma', link: '/promo', active: false, color: '#e11d48' },
      ]
      setBanners(seed)
      storage.setBanners(seed)
    }
  }, [])

  const save = (list) => {
    setBanners(list)
    storage.setBanners(list)
  }

  const handleSubmit = () => {
    if (!form.title.trim()) return
    if (editing) {
      save(banners.map(b => b.id === editing ? { ...b, ...form } : b))
      setEditing(null)
    } else {
      save([...banners, { id: `ban-${Date.now()}`, ...form }])
    }
    setForm({ title: '', subtitle: '', link: '', active: true, color: '#16A085' })
    setShowForm(false)
  }

  const startEdit = (b) => {
    setEditing(b.id)
    setForm({ title: b.title, subtitle: b.subtitle, link: b.link, active: b.active, color: b.color || '#16A085' })
    setShowForm(true)
  }

  const remove = (id) => {
    if (!confirm('Bannerni o\'chirishni tasdiqlaysizmi?')) return
    save(banners.filter(b => b.id !== id))
  }

  const toggleActive = (id) => {
    save(banners.map(b => b.id === id ? { ...b, active: !b.active } : b))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Bannerlar</h1>
          <p className="text-sm text-[var(--color-muted)]">Jami: {banners.length} • Faol: {banners.filter(b => b.active).length}</p>
        </div>
        <button onClick={() => { setShowForm(true); setEditing(null); setForm({ title: '', subtitle: '', link: '', active: true, color: '#16A085' }) }} className="btn-primary text-sm">
          <Plus className="w-4 h-4" /> Yangi banner
        </button>
      </div>

      {showForm && (
        <div className="card p-5 space-y-4">
          <h3 className="font-semibold">{editing ? 'Bannerni tahrirlash' : 'Yangi banner'}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-[var(--color-muted)]">Sarlavha *</label>
              <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="input text-sm mt-1" placeholder="Banner sarlavhasi" />
            </div>
            <div>
              <label className="text-xs text-[var(--color-muted)]">Havola</label>
              <input value={form.link} onChange={e => setForm({...form, link: e.target.value})} className="input text-sm mt-1" placeholder="/masters" />
            </div>
          </div>
          <div>
            <label className="text-xs text-[var(--color-muted)]">Pastki matn</label>
            <input value={form.subtitle} onChange={e => setForm({...form, subtitle: e.target.value})} className="input text-sm mt-1" placeholder="Qo'shimcha matn" />
          </div>
          <div className="flex items-center gap-4">
            <div>
              <label className="text-xs text-[var(--color-muted)]">Rang</label>
              <input type="color" value={form.color} onChange={e => setForm({...form, color: e.target.value})} className="mt-1 w-12 h-9 rounded cursor-pointer" />
            </div>
            <label className="flex items-center gap-2 text-sm mt-4 cursor-pointer">
              <input type="checkbox" checked={form.active} onChange={e => setForm({...form, active: e.target.checked})} />
              Faol
            </label>
          </div>
          <div className="flex gap-2">
            <button onClick={handleSubmit} className="btn-primary text-sm">
              <Check className="w-4 h-4" /> Saqlash
            </button>
            <button onClick={() => { setShowForm(false); setEditing(null) }} className="btn-secondary text-sm">
              <X className="w-4 h-4" /> Bekor
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {banners.map(b => (
          <div key={b.id} className="card overflow-hidden">
            <div className="h-24 flex items-center justify-center text-white p-4" style={{ backgroundColor: b.color || '#16A085' }}>
              <div className="text-center">
                <p className="font-bold text-lg">{b.title}</p>
                {b.subtitle && <p className="text-sm opacity-90 mt-1">{b.subtitle}</p>}
              </div>
            </div>
            <div className="p-4 flex items-center justify-between">
              <div className="text-xs text-[var(--color-muted)]">
                <p>Havola: {b.link || '—'}</p>
                <span className={`inline-flex mt-1 px-2 py-0.5 rounded-full font-medium ${b.active ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
                  {b.active ? 'Faol' : 'Nofaol'}
                </span>
              </div>
              <div className="flex gap-1">
                <button onClick={() => toggleActive(b.id)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-[var(--color-dark-border)]" title={b.active ? 'O\'chirish' : 'Yoqish'}>
                  {b.active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                <button onClick={() => startEdit(b)} className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50"><Pencil className="w-4 h-4" /></button>
                <button onClick={() => remove(b.id)} className="p-1.5 rounded-lg text-red-500 hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {banners.length === 0 && <div className="card p-12 text-center text-[var(--color-muted)]">Bannerlar yo'q. Yangi banner qo'shing.</div>}
    </div>
  )
}
