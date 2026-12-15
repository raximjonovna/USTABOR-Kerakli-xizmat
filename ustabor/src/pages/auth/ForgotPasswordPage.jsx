import { Link } from 'react-router-dom'
export default function ForgotPasswordPage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="card p-8 max-w-md w-full text-center">
        <h1 className="text-xl font-bold mb-4">Parolni tiklash</h1>
        <p className="text-sm text-[var(--color-muted)] mb-6">Bu demo frontend. Haqiqiy email yuborilmaydi. Login sahifasidan demo hisoblar bilan kiring.</p>
        <Link to="/login" className="btn-primary">Login sahifasiga</Link>
      </div>
    </div>
  )
}
