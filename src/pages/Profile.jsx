import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { user, loading } = useAuth()

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-white/10 bg-[#0b1320]/90 p-8 shadow-2xl shadow-slate-950/20">
        <div className="mb-8">
          <h1 className="text-4xl font-semibold text-white">Профиль</h1>
          <p className="mt-2 text-sm text-slate-400">
            Бул баракча колдонуучу маалыматын көрсөтөт. Эгер маалымат жүктөлүп жатса, өтүңүз.
          </p>
        </div>

        {loading ? (
          <div className="rounded-2xl bg-slate-900/80 p-6 text-slate-200">
            Маалымат жүктөлүүдө...
          </div>
        ) : !user ? (
          <div className="rounded-2xl bg-slate-900/80 p-6 text-slate-200">
            Профиль бош.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-[#111827]/80 p-6">
              <h2 className="text-xl font-semibold text-white mb-3">Колдонуучу маалыматы</h2>
              <p className="text-sm text-slate-400">
                <span className="font-semibold text-white">Email:</span> {user.email}
              </p>
              <p className="mt-3 text-sm text-slate-400">
                <span className="font-semibold text-white">UID:</span> {user.uid}
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-[#111827]/80 p-6">
              <h2 className="text-xl font-semibold text-white mb-3">Аккаунт статусу</h2>
              <p className="text-sm text-slate-400">Сиз системага киргенсиз жана жеке маалыматты бул жерден карасаңыз болот.</p>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
