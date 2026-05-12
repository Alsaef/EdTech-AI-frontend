import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axiosClient from '../api/axiosClient'
import { toast } from 'react-toastify'

const AdminDashboard = () => {
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalMaterials: 0,
    adminUsers: 0,
    studentUsers: 0,
    recentUsers: 0,
    recentMaterials: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await axiosClient.get('/admin/dashboard/stats')
      setStats(response.data)
    } catch (error) {
      toast.error('Failed to fetch dashboard stats')
    } finally {
      setLoading(false)
    }
  }

  const StatCard = ({ title, value, icon, color }) => (
    <div className={`bg-white p-6 rounded-lg shadow ${color}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
        <div className="text-4xl opacity-20">{icon}</div>
      </div>
    </div>
  )

  if (loading) {
    return (
      <div className="text-center py-10">Loading dashboard...</div>
    )
  }

  return (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard
            title="Total Users"
            value={stats.totalUsers}
            icon="👥"
            color="border-l-4 border-blue-500"
          />
          <StatCard
            title="Total Materials"
            value={stats.totalMaterials}
            icon="📚"
            color="border-l-4 border-green-500"
          />
          <StatCard
            title="Admin Users"
            value={stats.adminUsers}
            icon="👑"
            color="border-l-4 border-purple-500"
          />
          <StatCard
            title="Student Users"
            value={stats.studentUsers}
            icon="🎓"
            color="border-l-4 border-yellow-500"
          />
          <StatCard
            title="Recent Users (30d)"
            value={stats.recentUsers}
            icon="🆕"
            color="border-l-4 border-indigo-500"
          />
          <StatCard
            title="Recent Materials (30d)"
            value={stats.recentMaterials}
            icon="📝"
            color="border-l-4 border-red-500"
          />
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              onClick={() => navigate('/admin/users')}
              className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg text-left transition-colors"
            >
              <div className="text-blue-600 text-2xl mb-2">👥</div>
              <div className="font-medium text-gray-900">Manage Users</div>
              <div className="text-sm text-gray-600">View and manage user accounts</div>
            </button>

            <button
              onClick={() => navigate('/admin/materials')}
              className="p-4 bg-green-50 hover:bg-green-100 rounded-lg text-left transition-colors"
            >
              <div className="text-green-600 text-2xl mb-2">📚</div>
              <div className="font-medium text-gray-900">Manage Materials</div>
              <div className="text-sm text-gray-600">Upload and manage study materials</div>
            </button>

            <button
              onClick={() => navigate('/admin/speaking')}
              className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg text-left transition-colors"
            >
              <div className="text-purple-600 text-2xl mb-2">🎤</div>
              <div className="font-medium text-gray-900">Speaking Questions</div>
              <div className="text-sm text-gray-600">Manage IELTS speaking questions</div>
            </button>

            <button
              onClick={() => navigate('/admin/vocabulary')}
              className="p-4 bg-yellow-50 hover:bg-yellow-100 rounded-lg text-left transition-colors"
            >
              <div className="text-yellow-600 text-2xl mb-2">📖</div>
              <div className="font-medium text-gray-900">Vocabulary</div>
              <div className="text-sm text-gray-600">Manage vocabulary suggestions</div>
            </button>
          </div>
        </div>
      </div>
    
  )
}

export default AdminDashboard