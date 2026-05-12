import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import SkeletonLoader from '../components/SkeletonLoader'
import axiosClient from '../api/axiosClient'
import { toast } from 'react-toastify'

const MaterialDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [material, setMaterial] = useState(null)
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    content: '',
    description: ''
  })

  useEffect(() => {
    if (id) {
      fetchMaterial()
    }
  }, [id])

  const fetchMaterial = async () => {
    try {
      const response = await axiosClient.get(`/materials/${id}`)
      setMaterial(response.data)
      setFormData(response.data)
    } catch (error) {
      toast.error('Failed to fetch material')
      navigate('/materials')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    try {
      await axiosClient.put(`/materials/${id}`, formData)
      toast.success('Material updated!')
      setEditing(false)
      fetchMaterial()
    } catch (error) {
      toast.error('Failed to update material')
    }
  }

  if (loading) {
    return (
      <MainLayout>
        <SkeletonLoader />
      </MainLayout>
    )
  }

  if (!material) {
    return (
      <MainLayout>
        <div className="text-center">Material not found</div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">{material.title}</h1>
          <div className="flex gap-3">
            <Link
              to="/materials"
              className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Back to Materials
            </Link>
            <button
              onClick={() => setEditing(!editing)}
              className="px-6 py-2 bg-primary text-white rounded hover:bg-blue-700"
            >
              {editing ? 'Cancel' : 'Edit'}
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          {!editing ? (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600">Category</label>
                <p className="text-lg text-gray-900">{material.category}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Description</label>
                <p className="text-gray-700">{material.description}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Content</label>
                <p className="text-gray-700 whitespace-pre-wrap">{material.content}</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary min-h-64"
                />
              </div>

              <button
                type="submit"
                className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Save Changes
              </button>
            </form>
          )}
        </div>
      </div>
    </MainLayout>
  )
}

export default MaterialDetail
