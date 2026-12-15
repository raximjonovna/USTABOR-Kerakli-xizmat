import { Link } from 'react-router-dom'
export default function SelectRolePage() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="card p-8 max-w-md w-full">
        <h1 className="text-xl font-bold mb-6 text-center">Rolni tanlang</h1>
        <div className="space-y-3">
          <Link to="/register" className="btn-primary w-full block text-center">Mijoz sifatida</Link>
          <Link to="/register" className="btn-secondary w-full block text-center">Usta sifatida</Link>
        </div>
      </div>
    </div>
  )
}
