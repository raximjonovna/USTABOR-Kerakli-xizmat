import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { Plus, Pencil, Trash2, Check, X } from 'lucide-react'

export default function CategoriesManagementPage() {
  const { categories, updateCategories } = useApp()
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ nameUz: '', nameRu: '', nameEn: '', icon: 'Wrench' })
  const [showAdd, setShowAdd] = useState(false)

  const startEdit = (cat) => {
    setEditing(cat.id)
    setForm({
      nameUz: cat.name?.uz || '',
      nameRu: cat.name?.ru || '',
      nameEn: cat.name?.en || '',
      icon: cat.icon || 'Wrench',
    })
  }

  const saveEdit = () => {
    updateCategories(categories.map(c =>
      c.id === editing
        ? { ...c, name: { uz: form.nameUz, ru: form.nameRu, en: form.nameEn }, icon: form.icon }
        : c
    ))
    setEditing(null)
  }

  const addCategory = () => {
    if (!form.nameUz) return
    const id = form.nameUz.toLowerCase().replace(/\s+/g, '-').slice(0, 20) + '-' + Date.now().toString(36)
    updateCategories([...categories, {
      id,
      name: { uz: form.nameUz, ru: form.nameRu || form.nameUz, en: form.nameEn || form.nameUz },
      icon: form.icon,
      description: { uz: '', ru: '', en: '' },
      active: true,
      mastersCount: 0,
    }])
    setShowAdd(false)
    setForm({ nameUz: '', nameRu: '', nameEn: '', icon: 'Wrench' })
  }

  const remove = (id) => {
    if (!confirm('Kategoriyani o\'chirishni tasdiqlaysizmi?')) return
    updateCategories(categories.filter(c => c.id !== id))
  }

  const toggleActive = (id) => {
    updateCategories(categories.map(c => c.id === id ? { ...c, active: !c.active } : c))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Kategoriyalar</h1>
          <p className="text-sm text-[var(--color-muted)]">Jami: {categories.length}</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="btn-primary text-sm">
          <Plus className="w-4 h-4" /> Qo‘shish
        </button>
      </div>

      {showAdd && (
        <div className="card p-5 space-y-3">
          <h3 className="font-semibold">Yangi kategoriya</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input value={form.nameUz} onChange={e => setForm({...form, nameUz: e.target.value})} className="input text-sm" placeholder="Nom (UZ)" />
            <input value={form.nameRu} onChange={e => setForm({...form, nameRu: e.target.value})} className="input text-sm" placeholder="Nom (RU)" />
            <input value={form.nameEn} onChange={e => setForm({...form, nameEn: e.target.value})} className="input text-sm" placeholder="Nom (EN)" />
          </div>
          <div className="flex gap-2">
            <button onClick={addCategory} className="btn-primary text-sm">Saqlash</button>
            <button onClick={() => setShowAdd(false)} className="btn-secondary text-sm">Bekor</button>
          </div>
        </div>
      )}

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)] bg-gray-50 dark:bg-[var(--color-dark-border)]/50">
                <th className="text-left px-4 py-3 font-medium">Nomi (UZ)</th>
                <th className="text-left px-4 py-3 font-medium">Icon</th>
                <th className="text-left px-4 py-3 font-medium">Ustalar</th>
                <th className="text-left px-4 py-3 font-medium">Holat</th>
                <th className="text-right px-4 py-3 font-medium">Amallar</th>
              </tr>
            </thead>
            <tbody>
              {categories.map(c => (
                <tr key={c.id} className="border-b border-[var(--color-border)] dark:border-[var(--color-dark-border)]">
                  <td className="px-4 py-3">
                    {editing === c.id ? (
                      <input value={form.nameUz} onChange={e => setForm({...form, nameUz: e.target.value})} className="input text-sm py-1" />
                    ) : (
                      <span className="font-medium">{c.name?.uz}</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-[var(--color-muted)]">{c.icon}</td>
                  <td className="px-4 py-3">{c.mastersCount || 0}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => toggleActive(c.id)} className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${c.active ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600'}`}>
                      {c.active ? 'Faol' : 'Nofaol'}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      {editing === c.id ? (
                        <>
                          <button onClick={saveEdit} className="p-1.5 rounded-lg text-emerald-600 hover:bg-emerald-50"><Check className="w-4 h-4" /></button>
                          <button onClick={() => setEditing(null)} className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100"><X className="w-4 h-4" /></button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => startEdit(c)} className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50"><Pencil className="w-4 h-4" /></button>
                          <button onClick={() => remove(c.id)} className="p-1.5 rounded-lg text-red-500 hover:bg-red-50"><Trash2 className="w-4 h-4" /></button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
