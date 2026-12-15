import { useApp } from '../../context/AppContext'
export default function MasterVerificationPage() {
  const { masters, updateMasters } = useApp()
  const pending = masters.filter(m => !m.verified)
  const verify = (id) => {
    updateMasters(masters.map(m => m.id === id ? {...m, verified: true} : m))
  }
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">MasterVerificationPage</h1>
      <div className="space-y-3">
        {pending.length === 0 ? <div className="card p-8 text-center text-[var(--color-muted)]">Tekshirish uchun usta yo'q</div> :
          pending.map(m => (
            <div key={m.id} className="card p-4 flex items-center justify-between">
              <div><p className="font-semibold">{m.name}</p><p className="text-xs text-[var(--color-muted)]">{m.specialty}</p></div>
              <button onClick={() => verify(m.id)} className="btn-primary text-xs">Tasdiqlash</button>
            </div>
          ))
        }
      </div>
    </div>
  )
}
