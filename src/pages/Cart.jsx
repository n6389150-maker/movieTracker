import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getPosterUrl } from '../api/tmdb'
import { useCart } from '../context/CartContext'

const Cart = () => {
  const { cartItems, totalPrice, removeFromCart, itemCount, checkout } = useCart()
  const [checkoutMessage, setCheckoutMessage] = useState('')
  const [checkoutError, setCheckoutError] = useState('')

  const handleCheckout = async () => {
    setCheckoutMessage('')
    setCheckoutError('')

    try {
      await checkout()
      setCheckoutMessage('Order placed successfully!')
    } catch (error) {
      setCheckoutError('Unable to place order. Please try again.')
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-100">Shopping Cart</h1>
          <p className="text-sm text-slate-400">Review your selected movies and complete your digital purchase.</p>
        </div>
        <div className="rounded-full bg-slate-900 px-4 py-2 text-sm text-slate-300 ring-1 ring-slate-700">
          {itemCount} item{itemCount === 1 ? '' : 's'} in cart
        </div>
      </div>

      {checkoutMessage && (
        <div className="mt-6 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-emerald-100">
          {checkoutMessage}
        </div>
      )}

      {checkoutError && (
        <div className="mt-6 rounded-xl border border-rose-500/40 bg-rose-500/10 p-5 text-rose-100">
          {checkoutError}
        </div>
      )}

      {itemCount === 0 ? (
        <div className="mt-8 rounded-xl border border-white/10 bg-[#0f0f0f]/90 p-10 text-center text-slate-400">
          <p className="mb-4">Your cart is empty. Browse movies to add digital products to your order.</p>
          <Link to="/" className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-500">
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 xl:grid-cols-[1.5fr_0.8fr]">
          <section className="space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="flex flex-col gap-4 rounded-xl border border-white/10 bg-[#0f0f0f]/90 p-5 sm:flex-row">
                <img
                  src={getPosterUrl(item.poster_path)}
                  alt={item.title || item.name}
                  className="h-36 w-full rounded-xl object-cover sm:w-40"
                />
                <div className="flex flex-1 flex-col justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-100">{item.title || item.name}</h2>
                    <p className="text-sm text-slate-400">{item.release_date?.slice(0, 4) || item.first_air_date?.slice(0, 4) || 'N/A'}</p>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-slate-100">${item.price?.toFixed(2)}</span>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-500"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </section>

          <aside className="space-y-6 rounded-xl border border-white/10 bg-[#0f0f0f]/90 p-6">
            <div className="space-y-3">
              <h2 className="text-xl font-semibold text-slate-100">Order summary</h2>
              <p className="text-sm text-slate-400">Your cart total is stored securely and synced with Firestore when signed in.</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-[#111111]/95 p-6 text-slate-100">
              <div className="flex items-center justify-between text-sm text-slate-400">
                <span>Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
              <div className="mt-4 rounded-xl bg-[#0f0f0f]/95 p-4 text-lg font-semibold text-slate-100">
                <div className="flex items-center justify-between">
                  <span>Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-500"
            >
              Checkout
            </button>
          </aside>
        </div>
      )}
    </main>
  )
}

export default Cart
