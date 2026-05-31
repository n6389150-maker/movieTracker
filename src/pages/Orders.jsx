import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { Package, CalendarDays } from 'lucide-react'

const Orders = () => {
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [loadingOrders, setLoadingOrders] = useState(true)

  useEffect(() => {
    const loadOrders = async () => {
      if (!user) {
        navigate('/login')
        return
      }

      setLoadingOrders(true)
      try {
        const result = await getDocs(collection(db, 'users', user.uid, 'orders'))
        const loadedOrders = result.docs
          .map((doc) => {
            const data = doc.data()
            return {
              id: doc.id,
              totalPrice: data.totalPrice ?? 0,
              createdAt: data.createdAt?.toDate?.() ?? null,
              itemCount: Array.isArray(data.items) ? data.items.length : 0,
            }
          })
          .sort((a, b) => {
            if (!a.createdAt || !b.createdAt) return 0
            return b.createdAt - a.createdAt
          })

        setOrders(loadedOrders)
      } catch (error) {
        console.error('Unable to load orders:', error)
      } finally {
        setLoadingOrders(false)
      }
    }

    if (!loading) {
      loadOrders()
    }
  }, [user, loading, navigate])

  if (loading || loadingOrders) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16 text-slate-400 sm:px-6">
        Loading your orders…
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="space-y-6">
        <div className="flex items-center gap-3 text-rose-400">
          <Package className="h-5 w-5" />
          <div>
            <p className="text-sm uppercase tracking-[0.3em]">Your orders</p>
            <h1 className="text-3xl font-semibold text-slate-100">Order history</h1>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-xl border border-white/10 bg-[#0f0f0f]/90 p-10 text-center text-slate-400">
            <p className="text-lg text-slate-100">No orders yet.</p>
            <p className="mt-2">Place a checkout to see your purchase history.</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0a]">
            <table className="min-w-full text-left text-sm text-slate-300 divide-y divide-gray-800">
              <thead className="bg-slate-950 text-slate-400">
                <tr>
                  <th className="px-4 py-4">Order</th>
                  <th className="px-4 py-4">Items</th>
                  <th className="px-4 py-4">Total</th>
                  <th className="px-4 py-4">Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-t border-white/10 hover:bg-slate-950/80">
                    <td className="px-4 py-4 font-semibold text-slate-100">{order.id.slice(0, 8)}</td>
                    <td className="px-4 py-4 text-slate-400">{order.itemCount}</td>
                    <td className="px-4 py-4 text-slate-100">${order.totalPrice.toFixed(2)}</td>
                    <td className="px-4 py-4 text-slate-400">{order.createdAt ? order.createdAt.toLocaleString() : 'Pending'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}

export default Orders
