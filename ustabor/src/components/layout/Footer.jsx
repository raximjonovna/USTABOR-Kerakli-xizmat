import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[var(--color-primary)] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-xl mb-4">
              <span className="w-8 h-8 rounded-lg bg-[var(--color-accent)] flex items-center justify-center text-sm">U</span>
              USTABOR
            </div>
            <p className="text-sm text-white/70">{t('app.slogan')}</p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Platforma</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link to="/services" className="hover:text-white transition">{t('nav.services')}</Link></li>
              <li><Link to="/masters" className="hover:text-white transition">{t('nav.masters')}</Link></li>
              <li><Link to="/how-it-works" className="hover:text-white transition">{t('nav.howItWorks')}</Link></li>
              <li><Link to="/become-master" className="hover:text-white transition">{t('nav.becomeMaster')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">{t('footer.help')}</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link to="/faq" className="hover:text-white transition">{t('footer.faq')}</Link></li>
              <li><Link to="/help" className="hover:text-white transition">{t('footer.help')}</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">{t('footer.contact')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Huquqiy</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link to="/about" className="hover:text-white transition">{t('footer.about')}</Link></li>
              <li><Link to="/privacy" className="hover:text-white transition">{t('footer.privacy')}</Link></li>
              <li><Link to="/terms" className="hover:text-white transition">{t('footer.terms')}</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm text-white/50">
          © {year} USTABOR. {t('footer.rights')}.
        </div>
      </div>
    </footer>
  )
}
