import { Routes, Route, Navigate } from 'react-router-dom'
import { useApp } from './context/AppContext'
import PublicLayout from './components/layout/PublicLayout'
import DashboardLayout from './components/layout/DashboardLayout'

// Public
import HomePage from './pages/public/HomePage'
import ServicesPage from './pages/public/ServicesPage'
import CategoriesPage from './pages/public/CategoriesPage'
import CategoryDetailsPage from './pages/public/CategoryDetailsPage'
import MastersPage from './pages/public/MastersPage'
import MasterProfilePage from './pages/public/MasterProfilePage'
import SearchPage from './pages/public/SearchPage'
import AboutPage from './pages/public/AboutPage'
import ContactPage from './pages/public/ContactPage'
import FAQPage from './pages/public/FAQPage'
import HelpPage from './pages/public/HelpPage'
import PrivacyPage from './pages/public/PrivacyPage'
import TermsPage from './pages/public/TermsPage'
import HowItWorksPage from './pages/public/HowItWorksPage'
import BecomeMasterPage from './pages/public/BecomeMasterPage'
import PriceEstimatorPage from './pages/public/PriceEstimatorPage'

// Auth
import LoginPage from './pages/auth/LoginPage'
import RegisterPage from './pages/auth/RegisterPage'
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage'
import SelectRolePage from './pages/auth/SelectRolePage'

// Customer
import CustomerDashboard from './pages/customer/CustomerDashboard'
import MyOrdersPage from './pages/customer/MyOrdersPage'
import OrderDetailsPage from './pages/customer/OrderDetailsPage'
import CreateOrderPage from './pages/customer/CreateOrderPage'
import FavoritesPage from './pages/customer/FavoritesPage'
import CustomerMessagesPage from './pages/customer/MessagesPage'
import CustomerNotificationsPage from './pages/customer/NotificationsPage'
import CustomerProfilePage from './pages/customer/ProfilePage'
import CustomerReviewsPage from './pages/customer/ReviewsPage'
import CustomerAddressesPage from './pages/customer/AddressesPage'
import CustomerSettingsPage from './pages/customer/SettingsPage'

// Master
import MasterDashboard from './pages/master/MasterDashboard'
import MasterProfileEditPage from './pages/master/ProfileEditPage'
import MasterServicesPage from './pages/master/MyServicesPage'
import AddServicePage from './pages/master/AddServicePage'
import MasterOrdersPage from './pages/master/MyOrdersPage'
import MasterOrderDetailsPage from './pages/master/OrderDetailsPage'
import WorkSchedulePage from './pages/master/WorkSchedulePage'
import PortfolioPage from './pages/master/PortfolioPage'
import EarningsPage from './pages/master/EarningsPage'
import MasterReviewsPage from './pages/master/ReviewsPage'
import MasterMessagesPage from './pages/master/MessagesPage'
import MasterNotificationsPage from './pages/master/NotificationsPage'
import MasterSettingsPage from './pages/master/SettingsPage'

// Moderator
import ModeratorDashboard from './pages/moderator/ModeratorDashboard'
import MasterVerificationPage from './pages/moderator/MasterVerificationPage'
import ComplaintsPage from './pages/moderator/ComplaintsPage'
import ReviewsModerationPage from './pages/moderator/ReviewsModerationPage'

// Admin
import AdminDashboard from './pages/admin/AdminDashboard'
import UsersManagementPage from './pages/admin/UsersManagementPage'
import MastersManagementPage from './pages/admin/MastersManagementPage'
import CategoriesManagementPage from './pages/admin/CategoriesManagementPage'
import OrdersManagementPage from './pages/admin/OrdersManagementPage'
import ReviewsManagementPage from './pages/admin/ReviewsManagementPage'
import PromoCodesPage from './pages/admin/PromoCodesPage'
import BannersPage from './pages/admin/BannersPage'
import AnalyticsPage from './pages/admin/AnalyticsPage'
import SiteSettingsPage from './pages/admin/SiteSettingsPage'
import RegionsManagementPage from './pages/admin/RegionsManagementPage'

// System
import NotFoundPage from './pages/system/NotFoundPage'
import ForbiddenPage from './pages/system/ForbiddenPage'

function ProtectedRoute({ children, roles }) {
  const { currentUser } = useApp()
  if (!currentUser) return <Navigate to="/login" replace />
  if (roles && !roles.includes(currentUser.role)) return <Navigate to="/403" replace />
  return children
}

function App() {
  const { initialized } = useApp()

  if (!initialized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)] dark:bg-[var(--color-dark-bg)]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[var(--color-accent)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[var(--color-muted)]">Yuklanmoqda...</p>
        </div>
      </div>
    )
  }

  return (
    <Routes>
      {/* Public */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/categories/:id" element={<CategoryDetailsPage />} />
        <Route path="/masters" element={<MastersPage />} />
        <Route path="/masters/:id" element={<MasterProfilePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/help" element={<HelpPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/become-master" element={<BecomeMasterPage />} />
        <Route path="/price-estimator" element={<PriceEstimatorPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/select-role" element={<SelectRolePage />} />
      </Route>

      {/* Customer */}
      <Route path="/customer" element={
        <ProtectedRoute roles={['customer']}>
          <DashboardLayout role="customer" />
        </ProtectedRoute>
      }>
        <Route index element={<CustomerDashboard />} />
        <Route path="orders" element={<MyOrdersPage />} />
        <Route path="orders/:id" element={<OrderDetailsPage />} />
        <Route path="orders/create" element={<CreateOrderPage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="messages" element={<CustomerMessagesPage />} />
        <Route path="notifications" element={<CustomerNotificationsPage />} />
        <Route path="profile" element={<CustomerProfilePage />} />
        <Route path="reviews" element={<CustomerReviewsPage />} />
        <Route path="addresses" element={<CustomerAddressesPage />} />
        <Route path="settings" element={<CustomerSettingsPage />} />
      </Route>

      {/* Master */}
      <Route path="/master" element={
        <ProtectedRoute roles={['master']}>
          <DashboardLayout role="master" />
        </ProtectedRoute>
      }>
        <Route index element={<MasterDashboard />} />
        <Route path="profile" element={<MasterProfileEditPage />} />
        <Route path="services" element={<MasterServicesPage />} />
        <Route path="services/add" element={<AddServicePage />} />
        <Route path="orders" element={<MasterOrdersPage />} />
        <Route path="orders/:id" element={<MasterOrderDetailsPage />} />
        <Route path="schedule" element={<WorkSchedulePage />} />
        <Route path="portfolio" element={<PortfolioPage />} />
        <Route path="earnings" element={<EarningsPage />} />
        <Route path="reviews" element={<MasterReviewsPage />} />
        <Route path="messages" element={<MasterMessagesPage />} />
        <Route path="notifications" element={<MasterNotificationsPage />} />
        <Route path="settings" element={<MasterSettingsPage />} />
      </Route>

      {/* Moderator */}
      <Route path="/moderator" element={
        <ProtectedRoute roles={['moderator', 'admin']}>
          <DashboardLayout role="moderator" />
        </ProtectedRoute>
      }>
        <Route index element={<ModeratorDashboard />} />
        <Route path="verification" element={<MasterVerificationPage />} />
        <Route path="complaints" element={<ComplaintsPage />} />
        <Route path="reviews" element={<ReviewsModerationPage />} />
      </Route>

      {/* Admin */}
      <Route path="/admin" element={
        <ProtectedRoute roles={['admin']}>
          <DashboardLayout role="admin" />
        </ProtectedRoute>
      }>
        <Route index element={<AdminDashboard />} />
        <Route path="users" element={<UsersManagementPage />} />
        <Route path="masters" element={<MastersManagementPage />} />
        <Route path="categories" element={<CategoriesManagementPage />} />
        <Route path="orders" element={<OrdersManagementPage />} />
        <Route path="reviews" element={<ReviewsManagementPage />} />
        <Route path="promo-codes" element={<PromoCodesPage />} />
        <Route path="banners" element={<BannersPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="regions" element={<RegionsManagementPage />} />
        <Route path="settings" element={<SiteSettingsPage />} />
      </Route>

      <Route path="/403" element={<ForbiddenPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
