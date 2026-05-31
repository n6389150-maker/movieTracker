import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { collection, collectionGroup, getDocs } from 'firebase/firestore'
import {
  ArrowUpRight,
  BarChart3,
  Bell,
  Box,
  LayoutDashboard,
  Pencil,
  Search,
  ShieldCheck,
  ShoppingBag,
  Trash2,
} from 'lucide-react'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts'
import { db } from '../firebase/config'
import { getPosterUrl, getTrendingMovies } from '../api/tmdb'
import { useAuth } from '../context/AuthContext'

const revenueFallback = [
  { label: 'Day 1', revenue: 3000 },
  { label: 'Day 2', revenue: 3650 },
  { label: 'Day 3', revenue: 2100 },
  { label: 'Day 4', revenue: 3550 },
  { label: 'Day 5', revenue: 1500 },
  { label: 'Day 6', revenue: 3450 },
  { label: 'Day 7', revenue: 3800 },
]

const categoryData = [
  { name: 'Action', value: 25, color: '#e24343' },
  { name: 'Drama', value: 21, color: '#22c55e' },
  { name: 'Comedy', value: 29, color: '#f59e0b' },
  { name: 'Sci-Fi', value: 25, color: '#111827' },
]

const adminMenu = [
  { labelKey: 'admin.overview', key: 'overview', Icon: LayoutDashboard },
  { labelKey: 'admin.products', key: 'products', Icon: Box },
  { labelKey: 'admin.orders', key: 'orders', Icon: ShoppingBag },
  { labelKey: 'admin.analytics', key: 'analytics', Icon: BarChart3 },
]

const buildWeeklyRevenue = (orders) => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const days = Array.from({ length: 7 }, (_, index) => ({
    label: `Day ${index + 1}`,
    date: new Date(today.getTime() - (6 - index) * 24 * 60 * 60 * 1000),
    revenue: 0,
  }))

  orders.forEach((order) => {
    if (!order.createdAt) return
    const orderDate = new Date(order.createdAt)
    orderDate.setHours(0, 0, 0, 0)
    const diffDays = Math.floor((today.getTime() - orderDate.getTime()) / (24 * 60 * 60 * 1000))

    if (diffDays >= 0 && diffDays < 7) {
      days[6 - diffDays].revenue += order.totalPrice
    }
  })

  return days.some((day) => day.revenue > 0) ? days : revenueFallback
}

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)

const generateMoviePrice = (movieId) => {
  const seed = Number(String(movieId || 1).replace(/\D/g, '').slice(-6)) || 1
  const price = 12 + ((seed * 9301 + 49297) % 4300) / 100
  return Number(Math.min(55, price).toFixed(2))
}

const AdminDashboard = () => {
  const { t } = useTranslation()
  const { user, loading } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [totalUsers, setTotalUsers] = useState(0)
  const [totalOrders, setTotalOrders] = useState(0)
  const [totalRevenue, setTotalRevenue] = useState(0)
  const [weeklyRevenue, setWeeklyRevenue] = useState(revenueFallback)
  const [movies, setMovies] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loadingStats, setLoadingStats] = useState(true)

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoadingStats(true)

      try {
        const movieResults = await getTrendingMovies()
        setMovies(movieResults.map((movie) => ({ ...movie, price: generateMoviePrice(movie.id) })))

        if (!user) {
          setTotalUsers(284)
          setTotalOrders(12)
          setTotalRevenue(10940)
          setWeeklyRevenue(revenueFallback)
          return
        }

        const [usersSnapshot, ordersSnapshot] = await Promise.all([
          getDocs(collection(db, 'users')),
          getDocs(collectionGroup(db, 'orders')),
        ])

        const orders = ordersSnapshot.docs.map((doc) => {
          const data = doc.data()
          return {
            id: doc.id,
            totalPrice: data.totalPrice ?? 0,
            createdAt: data.createdAt?.toDate?.() ?? null,
            itemCount: Array.isArray(data.items) ? data.items.length : 0,
          }
        })

        setTotalUsers(usersSnapshot.size)
        setTotalOrders(orders.length || 12)
        setTotalRevenue(orders.reduce((sum, order) => sum + order.totalPrice, 0) || 10940)
        setWeeklyRevenue(buildWeeklyRevenue(orders))
      } catch (error) {
        console.error('Unable to load admin dashboard data:', error)
        setTotalUsers(284)
        setTotalOrders(12)
        setTotalRevenue(10940)
        setWeeklyRevenue(revenueFallback)
      } finally {
        setLoadingStats(false)
      }
    }

    fetchDashboardData()
  }, [user])

  const filteredMovies = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()
    if (!normalizedSearch) return movies
    return movies.filter((movie) => (movie.title || movie.name || '').toLowerCase().includes(normalizedSearch))
  }, [movies, searchTerm])

  const statsCards = [
    { title: t('admin.totalOrders'), value: totalOrders, trend: '+12.4%', positive: true },
    { title: t('admin.revenue'), value: formatCurrency(totalRevenue), trend: '+18.2%', positive: true },
    { title: t('admin.newCustomers'), value: totalUsers || 284, trend: '+6.9%', positive: true },
    { title: t('admin.activeSales'), value: Math.max(10, movies.length), trend: '+3.1%', positive: true },
  ]

  const deleteMovie = (movieId) => {
    setMovies((currentMovies) => currentMovies.filter((movie) => movie.id !== movieId))
  }

  if (loading || loadingStats) {
    return (
      <main className="min-h-screen bg-gray-50 p-8 text-gray-500">
        <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">{t('admin.loading')}</div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 text-black">
      <div className="grid min-h-screen lg:grid-cols-[312px_1fr]">
        <aside className="border-r border-gray-200 bg-white px-5 py-5">
          <div className="mb-10 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e24343] text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-black">{t('admin.exclusive')}</h2>
              <p className="text-sm text-gray-500">{t('admin.controlCenter')}</p>
            </div>
          </div>

          <nav className="space-y-3">
            {adminMenu.map(({ labelKey, key, Icon }) => {
              const isActive = activeTab === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={`flex h-12 w-full items-center gap-4 rounded-2xl px-5 text-sm font-bold transition-all duration-300 ${
                    isActive ? 'bg-[#e24343] text-black' : 'text-black hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {t(labelKey)}
                </button>
              )
            })}
          </nav>
        </aside>

        <section className="min-w-0">
          <div className="flex flex-col gap-4 border-b border-gray-200 bg-white px-8 py-5 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-100">
                <LayoutDashboard className="h-5 w-5 text-black" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-black">{t('admin.dashboard')}</h1>
                <p className="text-gray-500">{t('admin.subtitle')}</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex h-14 w-full items-center gap-3 rounded-2xl bg-gray-100 px-5 sm:w-72">
                <Search className="h-5 w-5 text-gray-500" />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder={t('search.insights')}
                  className="w-full bg-transparent text-sm text-black outline-none placeholder:text-gray-500"
                />
              </div>
              <button
                type="button"
                className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gray-100 text-black transition hover:bg-gray-200"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute right-4 top-4 h-2.5 w-2.5 rounded-full bg-[#e24343] ring-2 ring-gray-100" />
              </button>
              <div className="flex h-16 items-center gap-3 rounded-2xl border border-gray-200 bg-white px-4 shadow-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e24343] text-sm font-black text-white">
                  AD
                </div>
                <div className="pr-2">
                  <p className="text-sm font-bold text-black">{t('admin.adminUser')}</p>
                  <p className="text-xs tracking-[0.3em] text-gray-500">ADMIN</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-7 p-6 xl:p-9">
            <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-4">
              {statsCards.map((card) => (
                <div key={card.title} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-md shadow-gray-200/70">
                  <p className="text-base text-gray-500">{card.title}</p>
                  <p className="mt-4 text-4xl font-bold text-black">{card.value}</p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-sm font-bold text-[#e24343]">
                    <ArrowUpRight className="h-4 w-4" />
                    {card.trend}
                  </div>
                </div>
              ))}
            </div>

            {activeTab === 'products' ? (
              <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-md shadow-gray-200/70">
                <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h2 className="text-2xl font-bold text-black">{t('admin.products')}</h2>
                    <p className="text-gray-500">{t('admin.manageMovies')}</p>
                  </div>
                  <span className="text-sm font-bold text-gray-500">{filteredMovies.length} {t('admin.movies')}</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[760px] text-left">
                    <thead>
                      <tr className="border-b border-gray-200 text-sm text-gray-500">
                        <th className="py-4 font-semibold">{t('admin.movie')}</th>
                        <th className="py-4 font-semibold">{t('admin.rating')}</th>
                        <th className="py-4 font-semibold">{t('admin.votes')}</th>
                        <th className="py-4 font-semibold">{t('admin.price')}</th>
                        <th className="py-4 text-right font-semibold">{t('admin.actions')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMovies.map((movie) => (
                        <tr key={movie.id} className="border-b border-gray-100">
                          <td className="py-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={getPosterUrl(movie.poster_path)}
                                alt={movie.title || movie.name}
                                className="h-14 w-10 rounded-lg object-cover"
                              />
                              <div>
                                <p className="font-bold text-black">{movie.title || movie.name}</p>
                                <p className="text-sm text-gray-500">{movie.release_date?.slice(0, 4) || 'N/A'}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 font-semibold text-black">{(movie.vote_average || 0).toFixed(1)}</td>
                          <td className="py-4 text-gray-500">{movie.vote_count || 0}</td>
                          <td className="py-4 font-bold text-[#e24343]">${movie.price.toFixed(2)}</td>
                          <td className="py-4">
                            <div className="flex justify-end gap-2">
                              <button
                                type="button"
                                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-black transition hover:bg-gray-200"
                                aria-label={t('admin.editMovie')}
                              >
                                <Pencil className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteMovie(movie.id)}
                                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-[#e24343] transition hover:bg-red-100"
                                aria-label={t('admin.deleteMovie')}
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <>
                <div className="grid gap-7 xl:grid-cols-[1.7fr_0.95fr]">
                  <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-md shadow-gray-200/70">
                    <h2 className="text-2xl font-bold text-black">{t('admin.totalRevenue')}</h2>
                    <p className="mt-2 text-gray-500">{t('admin.revenueDescription')}</p>
                    <div className="mt-7 h-[330px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={weeklyRevenue} margin={{ top: 10, right: 18, left: -12, bottom: 0 }}>
                          <CartesianGrid stroke="#eeeeee" vertical={false} />
                          <XAxis dataKey="label" stroke="#6b7280" tickLine={false} axisLine={{ stroke: '#9ca3af' }} />
                          <YAxis stroke="#6b7280" tickLine={false} axisLine={{ stroke: '#9ca3af' }} />
                          <Tooltip formatter={(value) => formatCurrency(value)} />
                          <Line
                            type="monotone"
                            dataKey="revenue"
                            stroke="#e24343"
                            strokeWidth={3}
                            dot={{ r: 4, fill: '#ffffff', stroke: '#e24343', strokeWidth: 3 }}
                            activeDot={{ r: 6, fill: '#e24343' }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-md shadow-gray-200/70">
                    <h2 className="text-2xl font-bold text-black">{t('admin.salesByCategory')}</h2>
                    <p className="mt-2 text-gray-500">{t('admin.categoryDescription')}</p>
                    <div className="mt-8 h-[300px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={categoryData}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            innerRadius={68}
                            outerRadius={104}
                            startAngle={90}
                            endAngle={-270}
                            paddingAngle={0}
                          >
                            {categoryData.map((entry) => (
                              <Cell key={entry.name} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-md shadow-gray-200/70">
                  <h2 className="text-2xl font-bold text-black">{t('admin.orderVolume')}</h2>
                  <p className="mt-2 text-gray-500">{t('admin.orderVolumeDescription')}</p>
                  <div className="mt-6 grid gap-4 md:grid-cols-4">
                    {categoryData.map((category) => (
                      <div key={category.name} className="rounded-2xl bg-gray-50 p-4">
                        <div className="mb-3 h-2 rounded-full" style={{ backgroundColor: category.color }} />
                        <p className="text-sm font-bold text-black">{category.name}</p>
                        <p className="mt-1 text-2xl font-black text-black">{category.value}%</p>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}

export default AdminDashboard
