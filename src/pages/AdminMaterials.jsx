import React, { useState, useEffect } from 'react'
import axiosClient from '../api/axiosClient'
import { toast } from 'react-toastify'

const AdminMaterials = () => {
  const [materials, setMaterials] = useState([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState({})
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    fetchMaterials()
  }, [currentPage])

  const fetchMaterials = async () => {
    try {
      const response = await axiosClient.get(`/materials?page=${currentPage}&limit=10`)
      setMaterials(response.data.materials)
      setPagination(response.data.pagination)
    } catch (error) {
      toast.error('Failed to fetch materials')
    } finally {
      setLoading(false)
    }
  }

  const deleteMaterial = async (materialId) => {
    if (!window.confirm('Are you sure you want to delete this material?')) return

    try {
      await axiosClient.delete(`/materials/${materialId}`)
      toast.success('Material deleted successfully')
      fetchMaterials()
    } catch (error) {
      toast.error('Failed to delete material')
    }
  }

  const togglePublished = async (materialId, currentStatus) => {
    try {
      await axiosClient.put(`/materials/${materialId}`, { published: !currentStatus })
      toast.success('Material status updated successfully')
      fetchMaterials()
    } catch (error) {
      toast.error('Failed to update material status')
    }
  }

  if (loading) {
    return (
      <div className="text-center py-10">Loading materials...</div>
    )
  }

  return (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Manage Materials</h1>
        </div>

        <div className="bg-white shadow overflow-hidden sm:rounded-md">
          <ul className="divide-y divide-gray-200">
            {materials.map((material) => (
              <li key={material._id} className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center">
                      <div className="flex-1">
                        <h3 className="text-lg font-medium text-gray-900">{material.title}</h3>
                        <p className="text-sm text-gray-600">
                          By: {material.author?.name || 'Unknown'} • Created: {new Date(material.createdAt).toLocaleDateString()}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                          {material.content?.substring(0, 100)}...
                        </p>
                        <div className="flex items-center mt-2">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            material.published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {material.published ? 'Published' : 'Draft'}
                          </span>
                          {material.tags && material.tags.length > 0 && (
                            <div className="ml-4 flex flex-wrap gap-1">
                              {material.tags.map((tag, index) => (
                                <span key={index} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => togglePublished(material._id, material.published)}
                      className={`inline-flex items-center px-3 py-1 rounded-md text-sm font-medium ${
                        material.published
                          ? 'text-yellow-700 bg-yellow-100 hover:bg-yellow-200'
                          : 'text-green-700 bg-green-100 hover:bg-green-200'
                      }`}
                    >
                      {material.published ? 'Unpublish' : 'Publish'}
                    </button>
                    <button
                      onClick={() => deleteMaterial(material._id)}
                      className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium text-red-700 bg-red-100 hover:bg-red-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <div className="flex justify-center space-x-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 rounded-md text-sm font-medium bg-gray-200 text-gray-700 disabled:opacity-50"
            >
              Previous
            </button>
            <span className="px-3 py-1 text-sm text-gray-700">
              Page {currentPage} of {pagination.totalPages}
            </span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, pagination.totalPages))}
              disabled={currentPage === pagination.totalPages}
              className="px-3 py-1 rounded-md text-sm font-medium bg-gray-200 text-gray-700 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
   
  )
}

export default AdminMaterials