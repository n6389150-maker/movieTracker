import { useState } from 'react'
import { Mail, PhoneCall, MapPin, Send } from 'lucide-react'

const Contact = () => {
  const [status, setStatus] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setStatus('Thank you! Your message has been sent.')
    setTimeout(() => setStatus(''), 4000)
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-[2rem] border border-white/10 bg-[#0a0a0a]/95 p-10 shadow-2xl shadow-slate-950/30">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-rose-400">Contact Us</p>
            <h1 className="text-3xl font-semibold text-slate-100">Get in touch</h1>
            <p className="max-w-xl text-sm leading-7 text-slate-400">
              Have a question about the store, an order, or a partnership? Send us a message and we will reply as soon as possible.
            </p>
          </div>

          <div className="mt-10 space-y-5 rounded-xl border border-white/10 bg-[#0f0f0f]/90 p-6">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-slate-950 p-3 text-rose-400">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-100">Email</p>
                <p className="text-sm text-slate-400">support@movietracker.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-slate-950 p-3 text-rose-400">
                <PhoneCall className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-100">Phone</p>
                <p className="text-sm text-slate-400">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-slate-950 p-3 text-rose-400">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-100">Location</p>
                <p className="text-sm text-slate-400">Los Angeles, CA</p>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-[#0a0a0a]/95 p-10 shadow-2xl shadow-slate-950/30">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Get in touch</p>
            <h2 className="text-3xl font-semibold text-slate-100">Send us a message</h2>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label className="block text-sm text-slate-200">
              <span className="mb-2 block">Name</span>
              <input className="w-full rounded-xl border border-slate-700 bg-[#0f172a] px-4 py-3 text-slate-100 outline-none transition focus:border-[#007bff] focus:ring-0" type="text" required />
            </label>
            <label className="block text-sm text-slate-200">
              <span className="mb-2 block">Email</span>
              <input className="w-full rounded-xl border border-slate-700 bg-[#0f172a] px-4 py-3 text-slate-100 outline-none transition focus:border-[#007bff] focus:ring-0" type="email" required />
            </label>
            <label className="block text-sm text-slate-200">
              <span className="mb-2 block">Message</span>
              <textarea className="h-40 w-full rounded-xl border border-slate-700 bg-[#0f172a] px-4 py-3 text-slate-100 outline-none transition focus:border-[#007bff] focus:ring-0" required />
            </label>
            <button className="inline-flex items-center gap-2 rounded-full bg-[#007bff] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0064e6] focus:outline-none focus:ring-2 focus:ring-[#007bff]/30">
              <Send className="h-4 w-4" />
              Send Message
            </button>
            {status && <p className="text-sm text-emerald-300">{status}</p>}
          </form>
        </section>
      </div>
    </main>
  )
}

export default Contact
