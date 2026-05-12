import React, { useState, useEffect } from 'react'
import MainLayout from '../layouts/MainLayout'
import axiosClient from '../api/axiosClient'
import { toast } from 'react-toastify'

const WritingPractice = () => {
  const [taskType, setTaskType] = useState('task1')
  const [topic, setTopic] = useState('')
  const [content, setContent] = useState('')
  const [submissions, setSubmissions] = useState([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchSubmissions()
  }, [])

  const fetchSubmissions = async () => {
    try {
      const response = await axiosClient.get('/writing/my-submissions')
      setSubmissions(response.data)
    } catch (error) {
      toast.error('Failed to fetch submissions')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!topic.trim() || !content.trim()) {
      toast.error('Please fill in both topic and content')
      return
    }

    setSubmitting(true)
    try {
      await axiosClient.post('/writing/submit', {
        taskType,
        topic,
        content
      })
      toast.success('Writing submitted for review! AI feedback will be available soon.')
      setTopic('')
      setContent('')
      fetchSubmissions()
    } catch (error) {
      toast.error('Failed to submit writing')
    } finally {
      setSubmitting(false)
    }
  }

  const wordCount = content.split(/\s+/).filter(word => word.length > 0).length

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto py-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Writing Practice</h1>
          <p className="text-gray-600">Submit your writing and get AI-powered feedback</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Writing Form */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-6">New Submission</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Task Type
                </label>
                <select
                  value={taskType}
                  onChange={(e) => setTaskType(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="task1">Task 1 (Academic)</option>
                  <option value="task2">Task 2 (Academic)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Topic/Question
                </label>
                <textarea
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Enter the writing task topic or question..."
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  rows="3"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Writing
                </label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write your response here..."
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary min-h-64"
                  rows="12"
                  required
                />
                <div className="text-sm text-gray-600 mt-1">
                  Word count: {wordCount}
                  {taskType === 'task1' && wordCount < 150 && (
                    <span className="text-orange-600 ml-2">
                      (Minimum 150 words recommended)
                    </span>
                  )}
                  {taskType === 'task2' && wordCount < 250 && (
                    <span className="text-orange-600 ml-2">
                      (Minimum 250 words recommended)
                    </span>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full px-6 py-3 bg-primary text-white rounded hover:bg-blue-700 disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Submit for Review'}
              </button>
            </form>
          </div>

          {/* Previous Submissions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-6">Your Submissions</h2>

            {loading ? (
              <div className="text-center py-10">Loading submissions...</div>
            ) : submissions.length === 0 ? (
              <div className="text-center py-10 text-gray-600">
                No submissions yet. Submit your first writing task!
              </div>
            ) : (
              <div className="space-y-4">
                {submissions.map((submission) => (
                  <div key={submission._id} className="border border-gray-200 rounded p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          submission.taskType === 'task1'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-green-100 text-green-800'
                        }`}>
                          {submission.taskType.toUpperCase()}
                        </span>
                        <span className={`ml-2 px-2 py-1 rounded text-xs ${
                          submission.status === 'reviewed'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {submission.status}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        {new Date(submission.createdAt).toLocaleDateString()}
                      </div>
                    </div>

                    <p className="text-sm font-medium text-gray-900 mb-2 line-clamp-2">
                      {submission.topic}
                    </p>

                    <div className="text-sm text-gray-600 mb-2">
                      Words: {submission.wordCount}
                    </div>

                    {submission.aiFeedback && (
                      <div className="mt-3 p-3 bg-gray-50 rounded">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-gray-900">
                            Band Score: {submission.aiFeedback.score}/9
                          </span>
                        </div>
                        <p className="text-sm text-gray-700 line-clamp-3">
                          {submission.aiFeedback.feedback}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

export default WritingPractice