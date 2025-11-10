import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export default function Navbar() {
  const { user, clearAuth } = useAuthStore()
  return (
    <nav className="bg-white border-b shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-semibold text-lg">PRS</Link>
        <div className="flex items-center gap-4">
          {!user && (
            <>
              <Link to="/login" className="text-sm">Login</Link>
              <Link to="/register" className="text-sm">Register</Link>
            </>
          )}
          {user?.role === 'buyer' && (
            <>
              <Link to="/buyer/dashboard" className="text-sm">Dashboard</Link>
              <Link to="/buyer/inquiries" className="text-sm">Inquiries</Link>
            </>
          )}
          {user?.role === 'seller' && (
            <>
              <Link to="/seller/dashboard" className="text-sm">Dashboard</Link>
              <Link to="/seller/add-property" className="text-sm">Add Property</Link>
              <Link to="/seller/inquiries" className="text-sm">Inquiries</Link>
            </>
          )}
          {user?.role === 'admin' && (
            <>
              <Link to="/admin/dashboard" className="text-sm">Dashboard</Link>
              <Link to="/admin/properties" className="text-sm">Listings</Link>
              <Link to="/admin/users" className="text-sm">Users</Link>
            </>
          )}
          {user && (
            <button onClick={clearAuth} className="text-sm text-red-600">Logout</button>
          )}
        </div>
      </div>
    </nav>
  )
}
