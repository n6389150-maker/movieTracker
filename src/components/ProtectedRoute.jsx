import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { isAdmin } from '../utils/admin'

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-6rem)] flex items-center justify-center text-slate-400">
        Loading authentication…
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (adminOnly && !isAdmin(user.uid)) {
    return <Navigate to="/" replace />
  }

  return children
}

export default ProtectedRoute
