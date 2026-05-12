import React from 'react'
import { useChat } from '../hooks/useChat'
import MainLayout from '../layouts/MainLayout'
import MessageList from '../components/MessageList'
import MessageInput from '../components/MessageInput'

const Chat = () => {
  const { conversationHistory, loading, error, sendMessage, clearHistory } = useChat()

  const handleSendMessage = async (message) => {
    try {
      await sendMessage(message)
    } catch (err) {
      console.error('Failed to send message:', err)
    }
  }

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">AI Chat Assistant</h1>
          {conversationHistory.length > 0 && (
            <button
              onClick={clearHistory}
              className="px-4 py-2 text-red-600 border border-red-600 rounded hover:bg-red-50"
            >
              Clear History
            </button>
          )}
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <MessageList messages={conversationHistory} loading={loading} />
          {error && <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded text-red-700">{error}</div>}
          <MessageInput onSend={handleSendMessage} disabled={loading} />
        </div>
      </div>
    </MainLayout>
  )
}

export default Chat
