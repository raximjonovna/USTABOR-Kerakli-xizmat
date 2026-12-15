import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Search, Star, Shield, Clock, Users, CheckCircle, ArrowRight, Wrench, Zap, Wind, Armchair } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { motion } from 'framer-motion'

const iconMap = {
  Wrench: Wrench,
  Zap: Zap,
  Wind: Wind,
  Armchair: Armchair,
}

export default function HomePage() {
  const { t, i18n } = useTranslation()
  const { categories, masters, regions } = useApp()
  const navigate = useNavigate()
  const [serviceQuery, setServiceQuery] = useState('')
  const [regionQuery, setRegionQuery] = useState('')

  const lang = i18n.language || 'uz'

  const handleSearch = (e) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (serviceQuery) params.set('q', serviceQuery)
    if (regionQuery) params.set('region', regionQuery)
    navigate(`/search?${params.toString()}`)
  }

  const topMasters = [...masters].sort((a, b) => b.rating - a.rating).slice(0, 4)
  const popularCategories = categories.filter(c => c.active).slice(0, 8)

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[var(--color-primary)] to-[#0f2a3d] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--color-accent)] rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-[var(--color-accent)] rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4">
              {t('home.heroTitle')}
            </h1>
            <p className="text-lg text-white/80 mb-8">
              {t('home.heroSubtitle')}
            </p>

            {/* Search panel */}
            <form
              onSubmit={handleSearch}
              className="bg-white dark:bg-[var(--color-dark-surface)] rounded-2xl p-3 sm:p-4 shadow-2xl flex flex-col sm:flex-row gap-3"
            >
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={serviceQuery}
                  onChange={(e) => setServiceQuery(e.target.value)}
                  placeholder={t('home.searchService')}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-[var(--color-dark-border)] bg-transparent text-[var(--color-text)] dark:text-[var(--color-dark-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                />
              </div>
              <div className="flex-1 relative">
                <select
                  value={regionQuery}
                  onChange={(e) => setRegionQuery(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-[var(--color-dark-border)] bg-transparent text-[var(--color-text)] dark:text-[var(--color-dark-text)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] appearance-none"
                >
                  <option value="">{t('home.searchRegion')}</option>
                  {regions.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name[lang] || r.name.uz}
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn-primary px-8 py-3 rounded-xl whitespace-nowrap">
                {t('home.searchBtn')}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">{t('home.popularCategories')}</h2>
          <Link to="/services" className="text-[var(--color-accent)] text-sm font-medium flex items-center gap-1 hover:underline">
            {t('common.all')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {popularCategories.map((cat) => {
            const Icon = iconMap[cat.icon] || Wrench
            return (
              <Link
                key={cat.id}
                to={`/categories/${cat.id}`}
                className="card p-5 flex flex-col items-center text-center hover:border-[var(--color-accent)] transition group"
              >
                <div className="w-12 h-12 rounded-xl bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center mb-3 group-hover:bg-[var(--color-accent)] group-hover:text-white transition">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-medium text-sm">{cat.name[lang] || cat.name.uz}</h3>
                <p className="text-xs text-[var(--color-muted)] mt-1">{cat.mastersCount} usta</p>
              </Link>
            )
          })}
        </div>
      </section>

      {/* Top Masters */}
      <section className="bg-white dark:bg-[var(--color-dark-surface)] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">{t('home.topMasters')}</h2>
            <Link to="/masters" className="text-[var(--color-accent)] text-sm font-medium flex items-center gap-1 hover:underline">
              {t('common.all')} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topMasters.map((master) => (
              <div key={master.id} className="card p-5">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--color-accent)]/20 flex items-center justify-center text-[var(--color-accent)] font-bold text-lg">
                    {master.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold truncate">{master.name}</h3>
                    <p className="text-xs text-[var(--color-muted)]">
                      {categories.find(c => c.id === master.specialty)?.name[lang] || master.specialty}
                    </p>
                  </div>
                  {master.verified && (
                    <Shield className="w-5 h-5 text-[var(--color-accent)] shrink-0" title={t('common.verified')} />
                  )}
                </div>
                <div className="flex items-center gap-3 text-sm mb-3">
                  <span className="flex items-center gap-1 text-amber-500">
                    <Star className="w-4 h-4 fill-current" />
                    {master.rating}
                  </span>
                  <span className="text-[var(--color-muted)]">{master.reviewsCount} {t('common.reviews')}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--color-muted)]">{master.experience} {t('common.experience')}</span>
                  <span className="font-semibold text-[var(--color-accent)]">
                    {t('common.priceFrom')} {(master.priceFrom / 1000).toFixed(0)}k
                  </span>
                </div>
                <div className="mt-4 flex gap-2">
                  <Link to={`/masters/${master.id}`} className="btn-secondary flex-1 text-xs py-2">
                    {t('common.viewProfile')}
                  </Link>
                  <Link to={`/orders/create?master=${master.id}`} className="btn-primary flex-1 text-xs py-2">
                    {t('common.orderNow')}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-bold text-center mb-12">{t('home.howItWorks')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: Search, title: '1. Qidirish', desc: 'Kerakli xizmat va hududni tanlang' },
            { icon: Users, title: '2. Tanlash', desc: 'Ustalarni solishtiring va eng mosini tanlang' },
            { icon: CheckCircle, title: '3. Buyurtma', desc: 'Onlayn buyurtma bering va ishni kuzating' },
          ].map((step, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-[var(--color-accent)]/10 text-[var(--color-accent)] flex items-center justify-center mx-auto mb-4">
                <step.icon className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
              <p className="text-[var(--color-muted)] text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why USTABOR */}
      <section className="bg-[var(--color-primary)] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center mb-12">{t('home.whyUstabor')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: 'Ishonchli ustalar', desc: 'Barcha ustalar tekshiriladi va tasdiqlanadi' },
              { icon: Star, title: 'Reyting tizimi', desc: 'Haqiqiy mijozlar sharhlari asosida' },
              { icon: Clock, title: 'Tez javob', desc: 'Buyurtmalar tez qabul qilinadi' },
              { icon: CheckCircle, title: 'Qulay buyurtma', desc: 'Bir necha bosqichda buyurtma bering' },
            ].map((item, i) => (
              <div key={i} className="bg-white/10 rounded-xl p-6 text-center">
                <item.icon className="w-8 h-8 mx-auto mb-3 text-[var(--color-accent)]" />
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-white/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">{t('home.ctaTitle')}</h2>
        <p className="text-[var(--color-muted)] mb-8 max-w-xl mx-auto">
          Minglab mijozlar USTABOR orqali ishonchli ustalarni topishmoqda.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/masters" className="btn-primary px-8 py-3">
            {t('home.ctaBtn')}
          </Link>
          <Link to="/become-master" className="btn-outline px-8 py-3">
            {t('nav.becomeMaster')}
          </Link>
        </div>
      </section>
    </div>
  )
}
