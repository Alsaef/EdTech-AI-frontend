import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import SkeletonLoader from '../components/SkeletonLoader'
import axiosClient from '../api/axiosClient'
import { toast } from 'react-toastify'

const MaterialsList = () => {
  const [materials, setMaterials] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    fetchMaterials()
  }, [])

  const fetchMaterials = async () => {
    try {
      const response = await axiosClient.get('/materials')
      setMaterials(response.data.materials || response.data)
    } catch (error) {
      toast.error('Failed to fetch materials')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <MainLayout>
        <SkeletonLoader count={5} />
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Learning Materials</h1>
          <button
            onClick={() => navigate('/materials/create')}
            className="px-6 py-2 bg-primary text-white rounded hover:bg-blue-700"
          >
            Add Material
          </button>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Title</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Category</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Status</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {materials.map((material) => (
                <tr key={material._id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900">{material.title}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{material.category}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                      {material.published === true ? 'published' : 'draft'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <Link to={`/materials/${material._id}`} className="text-primary hover:underline">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {materials.length === 0 && (
          <div className="bg-white p-8 rounded-lg text-center">
            <p className="text-gray-600">No materials found. Create one to get started!</p>
          </div>
        )}
      </div>
    </MainLayout>
  )
}

export default MaterialsList
