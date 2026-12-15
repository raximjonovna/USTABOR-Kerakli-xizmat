import { useState } from 'react'
import { useApp } from '../../context/AppContext'
import { Save } from 'lucide-react'

export default function SiteSettingsPage() {
  const { settings, setSettings, clearDemoData } = useApp()
  const [form, setForm] = useState({
    siteName: settings?.siteName || 'USTABOR',
    slogan: settings?.slogan || 'Kerakli xizmat. Ishonchli usta. Qulay buyurtma.',
    maintenance: settings?.maintenance || false,
    allowRegistration: settings?.allowRegistration !== false,
  })
  const [saved, setSaved] = useState(false)

  const save = () => {
    setSettings(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold">Sayt sozlamalari</h1>
        <p className="text-sm text-[var(--color-muted)]">Umumiy platforma sozlamalari</p>
      </div>

      <div className="card p-6 space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1.5">Sayt nomi</label>
          <input value={form.siteName} onChange={e => setForm({...form, siteName: e.target.value})} className="input" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1.5">Shior</label>
          <input value={form.slogan} onChange={e => setForm({...form, slogan: e.target.value})} className="input" />
        </div>
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={form.allowRegistration} onChange={e => setForm({...form, allowRegistration: e.target.checked})} className="rounded" />
          <span className="text-sm">Ro‘yxatdan o‘tishga ruxsat</span>
        </label>
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={form.maintenance} onChange={e => setForm({...form, maintenance: e.target.checked})} className="rounded" />
          <span className="text-sm">Texnik ishlar rejimi</span>
        </label>
        <button onClick={save} className="btn-primary">
          <Save className="w-4 h-4" /> {saved ? 'Saqlandi!' : 'Saqlash'}
        </button>
      </div>

      <div className="card p-6 border-red-200 dark:border-red-900">
        <h3 className="font-semibold text-red-600 mb-2">Xavfli zona</h3>
        <p className="text-sm text-[var(--color-muted)] mb-4">Barcha demo ma'lumotlarni LocalStorage dan tozalaydi.</p>
        <button
          onClick={() => { if (confirm('Barcha ma\'lumotlar o\'chiriladi. Davom etasizmi?')) clearDemoData() }}
          className="btn-danger text-sm"
        >
          Demo ma'lumotlarni tozalash
        </button>
      </div>
    </div>
  )
}
