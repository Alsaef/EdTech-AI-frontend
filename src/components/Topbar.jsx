import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const Topbar = () => {
  const { user } = useAuth()

  return (
    <header className="h-16 bg-white border-b border-gray-200 fixed top-0 right-0 left-64 flex items-center px-6">
      <div className="flex justify-between items-center w-full">
        <h2 className="text-lg font-semibold text-gray-800">Welcome to EdTech</h2>
        <div className="flex items-center space-x-4">
          {user && user.role === 'admin' && (
            <Link
              to="/admin"
              className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700 transition"
            >
              Admin Panel
            </Link>
          )}
          <div className="text-sm text-gray-600">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Topbar
