import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import { useAuth } from '../hooks/useAuth'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend)

const Dashboard = () => {
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (user && user.role === 'admin') {
      navigate('/admin')
    }
  }, [user, navigate])
  const chartData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Materials Learned',
        data: [4, 8, 12, 16],
        borderColor: '#1e40af',
        backgroundColor: 'rgba(30, 64, 175, 0.1)',
        tension: 0.4
      },
      {
        label: 'Quizzes Completed',
        data: [2, 5, 8, 11],
        borderColor: '#06b6d4',
        backgroundColor: 'rgba(6, 182, 212, 0.1)',
        tension: 0.4
      }
    ]
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>

        <div className="grid grid-cols-3 gap-6">
          <Link to="/materials" className="bg-white p-6 rounded-lg shadow border-l-4 border-primary hover:shadow-lg transition">
            <h3 className="text-sm font-medium text-gray-600">Total Materials</h3>
            <p className="text-3xl font-bold text-primary mt-2">24</p>
          </Link>

          <div className="bg-white p-6 rounded-lg shadow border-l-4 border-accent">
            <h3 className="text-sm font-medium text-gray-600">Completed</h3>
            <p className="text-3xl font-bold text-accent mt-2">18</p>
          </div>

          <Link to="/chat" className="bg-white p-6 rounded-lg shadow border-l-4 border-secondary hover:shadow-lg transition">
            <h3 className="text-sm font-medium text-gray-600">Progress</h3>
            <p className="text-3xl font-bold text-secondary mt-2">75%</p>
          </Link>
        </div>

        {/* Practice Quick Access */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Practice Areas</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link
              to="/speaking"
              className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg text-center transition-colors"
            >
              <div className="text-3xl mb-2">🎤</div>
              <div className="font-medium text-gray-900">Speaking Practice</div>
              <div className="text-sm text-gray-600">IELTS-style speaking questions</div>
            </Link>

            <Link
              to="/writing"
              className="p-4 bg-green-50 hover:bg-green-100 rounded-lg text-center transition-colors"
            >
              <div className="text-3xl mb-2">✍️</div>
              <div className="font-medium text-gray-900">Writing Practice</div>
              <div className="text-sm text-gray-600">AI-powered writing feedback</div>
            </Link>

            <Link
              to="/vocabulary"
              className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg text-center transition-colors"
            >
              <div className="text-3xl mb-2">📖</div>
              <div className="font-medium text-gray-900">Vocabulary</div>
              <div className="text-sm text-gray-600">Advanced vocabulary learning</div>
            </Link>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Learning Progress</h2>
          <Line data={chartData} options={{ responsive: true, plugins: { legend: { position: 'top' } } }} />
        </div>
      </div>
    </MainLayout>
  )
}

export default Dashboard
