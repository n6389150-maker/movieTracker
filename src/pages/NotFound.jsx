import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center justify-center px-4 py-16 sm:px-6">
      <div className="w-full rounded-[2rem] border border-slate-800 bg-[#0a0f1e] p-10 shadow-2xl shadow-slate-950/40 sm:p-16">
        <div className="space-y-8 text-center">
          <div className="inline-flex rounded-full border border-slate-700 bg-[#07111f] px-6 py-3 text-sm uppercase tracking-[0.35em] text-rose-400">
            Page not found
          </div>
          <h1 className="text-[5rem] font-black tracking-tight text-slate-100 sm:text-[6rem]">404</h1>
          <div className="space-y-4">
            <p className="max-w-3xl mx-auto text-lg text-slate-300 sm:text-xl">
              Oops! The movie you are looking for has been deleted from our database.
            </p>
            <p className="text-sm text-slate-500">Let's get you back to the latest releases and trending picks.</p>
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-full bg-[#007bff] px-6 py-3 text-sm font-semibold text-white transition duration-200 hover:bg-[#0064e6] focus:outline-none focus:ring-2 focus:ring-[#007bff]/50"
            >
              Back to Home
            </Link>
            <div className="rounded-3xl bg-[#07111f] px-5 py-3 text-sm text-slate-400 ring-1 ring-slate-800">
              Browse the latest trending movies or use search to explore more.
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default NotFound
