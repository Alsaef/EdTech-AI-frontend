import { useState } from 'react'
import axiosClient from '../api/axiosClient'

export const useChat = () => {
  const [conversationHistory, setConversationHistory] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const sendMessage = async (prompt) => {
    if (!prompt.trim()) return

    const userMessage = { role: 'user', content: prompt }
    const updatedHistory = [...conversationHistory, userMessage]
    setConversationHistory(updatedHistory)
    setLoading(true)
    setError(null)

    try {
      const response = await axiosClient.post('/ai/generate', {
        prompt,
        conversationHistory: updatedHistory
      })

      const assistantMessage = { role: 'assistant', content: response.data.response }
      setConversationHistory((prev) => [...prev, assistantMessage])
      return response.data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  const clearHistory = () => {
    setConversationHistory([])
  }

  return {
    conversationHistory,
    loading,
    error,
    sendMessage,
    clearHistory
  }
}
