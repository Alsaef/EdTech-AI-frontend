import React, { useState, useEffect } from 'react'
import MainLayout from '../layouts/MainLayout'
import axiosClient from '../api/axiosClient'
import { toast } from 'react-toastify'

const SpeakingPractice = () => {
  const [question, setQuestion] = useState(null)
  const [loading, setLoading] = useState(false)
  const [recording, setRecording] = useState(false)
  const [audioBlob, setAudioBlob] = useState(null)
  const [feedback, setFeedback] = useState(null)

  const getRandomQuestion = async () => {
    setLoading(true)
    try {
      const response = await axiosClient.get('/speaking/random')
      setQuestion(response.data)
      setFeedback(null)
      setAudioBlob(null)
    } catch (error) {
      toast.error('Failed to load question')
    } finally {
      setLoading(false)
    }
  }

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      const chunks = []

      mediaRecorder.ondataavailable = (event) => {
        chunks.push(event.data)
      }

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/wav' })
        setAudioBlob(blob)
        stream.getTracks().forEach(track => track.stop())
      }

      mediaRecorder.start()
      setRecording(true)

      setTimeout(() => {
        mediaRecorder.stop()
        setRecording(false)
        toast.success('Recording completed')
      }, 30000) // 30 seconds max
    } catch (error) {
      toast.error('Failed to start recording')
    }
  }

  const stopRecording = () => {
    setRecording(false)
  }

  const submitRecording = async () => {
    if (!audioBlob) return

    const formData = new FormData()
    formData.append('audio', audioBlob)
    formData.append('questionId', question._id)

    try {
      // For now, just show a mock feedback
      // In a real app, you'd send the audio to a speech-to-text service
      setFeedback({
        transcription: "This is a mock transcription of your speaking response.",
        score: 7.5,
        feedback: "Good fluency and coherence. Work on pronunciation of some words.",
        suggestions: [
          "Practice pronunciation of complex words",
          "Use more varied vocabulary",
          "Improve sentence structure variety"
        ]
      })
      toast.success('Feedback generated')
    } catch (error) {
      toast.error('Failed to process recording')
    }
  }

  useEffect(() => {
    getRandomQuestion()
  }, [])

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto py-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Speaking Practice</h1>
          <p className="text-gray-600">Practice IELTS-style speaking questions with AI feedback</p>
        </div>

        <div className="bg-white rounded-lg shadow p-8">
          {loading ? (
            <div className="text-center py-10">Loading question...</div>
          ) : question ? (
            <div className="space-y-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <div className="flex items-center mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    question.category === 'part1' ? 'bg-green-100 text-green-800' :
                    question.category === 'part2' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {question.category.toUpperCase()}
                  </span>
                  <span className="ml-4 text-sm text-gray-600 capitalize">
                    {question.difficulty} Level
                  </span>
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  {question.question}
                </h2>
                {question.sampleAnswer && (
                  <div className="text-sm text-gray-600">
                    <strong>Sample Answer:</strong> {question.sampleAnswer}
                  </div>
                )}
              </div>

              <div className="flex justify-center space-x-4">
                <button
                  onClick={getRandomQuestion}
                  className="px-6 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                >
                  New Question
                </button>

                {!recording && !audioBlob && (
                  <button
                    onClick={startRecording}
                    className="px-6 py-2 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    🎤 Start Recording (30s)
                  </button>
                )}

                {recording && (
                  <button
                    onClick={stopRecording}
                    className="px-6 py-2 bg-red-700 text-white rounded"
                  >
                    ⏹️ Stop Recording
                  </button>
                )}

                {audioBlob && !recording && (
                  <button
                    onClick={submitRecording}
                    className="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                  >
                    Get Feedback
                  </button>
                )}
              </div>

              {recording && (
                <div className="text-center text-red-600 font-medium">
                  🔴 Recording... Speak clearly!
                </div>
              )}

              {audioBlob && (
                <div className="text-center text-green-600">
                  ✓ Recording saved. Click "Get Feedback" to analyze.
                </div>
              )}

              {question.tips && question.tips.length > 0 && (
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h3 className="font-medium text-yellow-800 mb-2">Tips:</h3>
                  <ul className="list-disc list-inside text-sm text-yellow-700 space-y-1">
                    {question.tips.map((tip, index) => (
                      <li key={index}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-10">
              <p className="text-gray-600 mb-4">No questions available</p>
              <button
                onClick={getRandomQuestion}
                className="px-6 py-2 bg-primary text-white rounded hover:bg-blue-700"
              >
                Try Again
              </button>
            </div>
          )}
        </div>

        {feedback && (
          <div className="bg-white rounded-lg shadow p-8 mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">AI Feedback</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">
                  {feedback.score}/9
                </div>
                <div className="text-sm text-blue-800">Overall Band Score</div>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-lg font-semibold text-green-800 mb-2">
                  Transcription
                </div>
                <div className="text-sm text-green-700">
                  {feedback.transcription}
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">Feedback:</h3>
              <p className="text-gray-700">{feedback.feedback}</p>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Suggestions:</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                {feedback.suggestions.map((suggestion, index) => (
                  <li key={index}>{suggestion}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  )
}

export default SpeakingPractice