import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const Sidebar = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout, user } = useAuth()

  const isActive = (path) => location.pathname === path

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside className="w-64 bg-primary text-white flex flex-col h-screen fixed left-0 top-0">
      <div className="p-6 border-b border-blue-700">
        <h1 className="text-2xl font-bold">EdTech AI</h1>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <Link
          to="/dashboard"
          className={`block px-4 py-2 rounded ${isActive('/dashboard') ? 'bg-blue-700' : 'hover:bg-blue-600'}`}
        >
          Dashboard
        </Link>

        {/* Practice Section */}
        <div className="pt-4">
          <div className="text-xs font-semibold text-blue-200 uppercase tracking-wide mb-2">
            Practice
          </div>
          <Link
            to="/speaking"
            className={`block px-4 py-2 rounded ${isActive('/speaking') ? 'bg-blue-700' : 'hover:bg-blue-600'}`}
          >
            🎤 Speaking
          </Link>
          <Link
            to="/writing"
            className={`block px-4 py-2 rounded ${isActive('/writing') ? 'bg-blue-700' : 'hover:bg-blue-600'}`}
          >
            ✍️ Writing
          </Link>
          <Link
            to="/vocabulary"
            className={`block px-4 py-2 rounded ${isActive('/vocabulary') ? 'bg-blue-700' : 'hover:bg-blue-600'}`}
          >
            📖 Vocabulary
          </Link>
        </div>

        {/* Resources Section */}
        <div className="pt-4">
          <div className="text-xs font-semibold text-blue-200 uppercase tracking-wide mb-2">
            Resources
          </div>
          <Link
            to="/materials"
            className={`block px-4 py-2 rounded ${isActive('/materials') ? 'bg-blue-700' : 'hover:bg-blue-600'}`}
          >
            📚 Materials
          </Link>
          <Link
            to="/chat"
            className={`block px-4 py-2 rounded ${isActive('/chat') ? 'bg-blue-700' : 'hover:bg-blue-600'}`}
          >
            🤖 AI Chat
          </Link>
        </div>

        {/* Admin Section */}
        {user?.role === 'admin' && (
          <div className="pt-4">
            <div className="text-xs font-semibold text-yellow-200 uppercase tracking-wide mb-2">
              Admin
            </div>
            <Link
              to="/admin"
              className={`block px-4 py-2 rounded ${isActive('/admin') ? 'bg-yellow-600' : 'hover:bg-yellow-500'}`}
            >
              📊 Dashboard
            </Link>
            <Link
              to="/admin/users"
              className={`block px-4 py-2 rounded ${isActive('/admin/users') ? 'bg-yellow-600' : 'hover:bg-yellow-500'}`}
            >
              👥 Users
            </Link>
          </div>
        )}
      </nav>

      <div className="p-4 border-t border-blue-700">
        <button
          onClick={handleLogout}
          className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 rounded text-white"
        >
          Logout
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
