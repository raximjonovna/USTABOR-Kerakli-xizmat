import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Wrench, Zap, Wind, Armchair, HardHat, Paintbrush, Hammer, Flame,
  Refrigerator, Monitor, Car, Sparkles, Square, DoorOpen, Home,
  Flower2, Truck, Settings, Scissors, MoreHorizontal
} from 'lucide-react'
import { useApp } from '../../context/AppContext'

const iconMap = {
  Wrench, Zap, Wind, Armchair, HardHat, Paintbrush, Hammer, Flame,
  Refrigerator, Monitor, Car, Sparkles, Square, DoorOpen, Home,
  Flower2, Truck, Settings, Scissors, MoreHorizontal
}

export default function ServicesPage() {
  const { t, i18n } = useTranslation()
  const { categories, masters } = useApp()
  const lang = i18n.language || 'uz'

  const getMasterCount = (catId) =>
    masters.filter(m => m.specialty === catId || m.categories?.includes(catId)).length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold mb-2">{t('nav.services')}</h1>
      <p className="text-[var(--color-muted)] mb-8">Barcha xizmat kategoriyalari — ustalar yo‘nalishi va sharhlari bilan</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {categories.filter(c => c.active).map(cat => {
          const Icon = iconMap[cat.icon] || Wrench
          const count = getMasterCount(cat.id)
          const catMasters = masters.filter(m => m.specialty === cat.id || m.categories?.includes(cat.id))
          const avgRating = catMasters.length
            ? (catMasters.reduce((s, m) => s + (m.rating || 0), 0) / catMasters.length).toFixed(1)
            : null

          return (
            <Link
              key={cat.id}
              to={`/categories/${cat.id}`}
              className="card p-5 hover:border-[var(--color-accent)] transition group"
            >
              <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center mb-3 group-hover:bg-[var(--color-accent)] group-hover:text-white transition">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold">{cat.name[lang] || cat.name.uz}</h3>
              <p className="text-xs text-[var(--color-muted)] mt-1 line-clamp-2">
                {cat.description?.[lang] || cat.description?.uz}
              </p>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-[var(--color-accent)] font-medium">{count} usta</span>
                {avgRating && (
                  <span className="text-amber-500 font-medium">★ {avgRating}</span>
                )}
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
