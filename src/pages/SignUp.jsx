import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const SignUp = () => {
  const { register } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    try {
      setLoading(true)
      await register(email, password)
      navigate('/')
    } catch (err) {
      setError('Sign up failed. Please try again with a valid email and password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="mx-auto max-w-md px-4 py-12 sm:px-6">
      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#0a0a0a] p-10 shadow-2xl shadow-slate-950/40">
        <h1 className="text-4xl font-semibold text-slate-100">Create an account</h1>
        <p className="mt-2 text-sm text-slate-400">
          Sign up to save favorites, sync your cart, and enjoy a personalized Movie Tracker experience.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block space-y-2 text-sm text-slate-200">
            <span>Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl border border-white/10 bg-[#111111] px-4 py-3 text-slate-100 outline-none transition focus:border-red-600"
            />
          </label>

          <label className="block space-y-2 text-sm text-slate-200">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="w-full rounded-xl border border-white/10 bg-[#111111] px-4 py-3 text-slate-100 outline-none transition focus:border-red-600"
            />
          </label>

          <label className="block space-y-2 text-sm text-slate-200">
            <span>Confirm Password</span>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={6}
              className="w-full rounded-xl border border-white/10 bg-[#111111] px-4 py-3 text-slate-100 outline-none transition focus:border-red-600"
            />
          </label>

          {error && <p className="text-sm text-rose-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-slate-100 px-5 py-3 font-semibold text-slate-950 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? 'Creating account…' : 'Sign Up'}
          </button>

          <p className="text-center text-sm text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-slate-100 hover:text-white">
              Log In
            </Link>
          </p>
        </form>
      </div>
    </main>
  )
}

export default SignUp
