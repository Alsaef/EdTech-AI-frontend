import React, { useState, useEffect } from 'react'
import MainLayout from '../layouts/MainLayout'
import axiosClient from '../api/axiosClient'
import { toast } from 'react-toastify'

const VocabularyPractice = () => {
  const [vocabulary, setVocabulary] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showDefinition, setShowDefinition] = useState(false)
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [isSearching, setIsSearching] = useState(false)

  useEffect(() => {
    fetchRandomVocabulary()
  }, [])

  const fetchRandomVocabulary = async () => {
    try {
      const response = await axiosClient.get('/vocabulary/random?count=10')
      setVocabulary(response.data)
      setCurrentIndex(0)
      setShowDefinition(false)
    } catch (error) {
      toast.error('Failed to load vocabulary')
    } finally {
      setLoading(false)
    }
  }

  const searchVocabulary = async (term) => {
    if (!term.trim()) {
      setSearchResults([])
      return
    }

    setIsSearching(true)
    try {
      const response = await axiosClient.get(`/vocabulary/search?q=${encodeURIComponent(term)}`)
      setSearchResults(response.data)
    } catch (error) {
      toast.error('Search failed')
    } finally {
      setIsSearching(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    searchVocabulary(searchTerm)
  }

  const nextWord = () => {
    if (currentIndex < vocabulary.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setShowDefinition(false)
    }
  }

  const prevWord = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setShowDefinition(false)
    }
  }

  const currentWord = vocabulary[currentIndex]

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto py-10">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Vocabulary Practice</h1>
          <p className="text-gray-600">Learn advanced vocabulary for IELTS success</p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <form onSubmit={handleSearch} className="flex gap-4">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search for words..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              type="submit"
              disabled={isSearching}
              className="px-6 py-2 bg-primary text-white rounded hover:bg-blue-700 disabled:opacity-50"
            >
              {isSearching ? 'Searching...' : 'Search'}
            </button>
          </form>

          {searchResults.length > 0 && (
            <div className="mt-4 space-y-2">
              <h3 className="font-medium text-gray-900">Search Results:</h3>
              {searchResults.map((word) => (
                <div key={word._id} className="p-3 bg-gray-50 rounded">
                  <div className="font-semibold text-lg text-gray-900">{word.word}</div>
                  <div className="text-gray-700">{word.definition}</div>
                  {word.synonyms && word.synonyms.length > 0 && (
                    <div className="text-sm text-gray-600 mt-1">
                      <strong>Synonyms:</strong> {word.synonyms.join(', ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Vocabulary Cards */}
        <div className="bg-white rounded-lg shadow p-8">
          {loading ? (
            <div className="text-center py-10">Loading vocabulary...</div>
          ) : vocabulary.length === 0 ? (
            <div className="text-center py-10">
              <p className="text-gray-600 mb-4">No vocabulary available</p>
              <button
                onClick={fetchRandomVocabulary}
                className="px-6 py-2 bg-primary text-white rounded hover:bg-blue-700"
              >
                Try Again
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Progress */}
              <div className="flex justify-between items-center text-sm text-gray-600">
                <span>Word {currentIndex + 1} of {vocabulary.length}</span>
                <div className="flex gap-2">
                  <span className={`px-2 py-1 rounded text-xs ${
                    currentWord.category === 'academic' ? 'bg-blue-100 text-blue-800' :
                    currentWord.category === 'business' ? 'bg-green-100 text-green-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {currentWord.category}
                  </span>
                  <span className={`px-2 py-1 rounded text-xs ${
                    currentWord.difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
                    currentWord.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {currentWord.difficulty}
                  </span>
                </div>
              </div>

              {/* Word Card */}
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900 mb-4">
                  {currentWord.word}
                </div>

                <button
                  onClick={() => setShowDefinition(!showDefinition)}
                  className="px-6 py-2 bg-primary text-white rounded hover:bg-blue-700 mb-6"
                >
                  {showDefinition ? 'Hide Definition' : 'Show Definition'}
                </button>

                {showDefinition && (
                  <div className="space-y-4">
                    <div className="bg-gray-50 p-6 rounded-lg">
                      <h3 className="font-semibold text-gray-900 mb-2">Definition:</h3>
                      <p className="text-gray-700">{currentWord.definition}</p>
                    </div>

                    {currentWord.synonyms && currentWord.synonyms.length > 0 && (
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-blue-900 mb-2">Synonyms:</h3>
                        <p className="text-blue-800">{currentWord.synonyms.join(', ')}</p>
                      </div>
                    )}

                    {currentWord.antonyms && currentWord.antonyms.length > 0 && (
                      <div className="bg-red-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-red-900 mb-2">Antonyms:</h3>
                        <p className="text-red-800">{currentWord.antonyms.join(', ')}</p>
                      </div>
                    )}

                    {currentWord.examples && currentWord.examples.length > 0 && (
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h3 className="font-semibold text-green-900 mb-2">Examples:</h3>
                        <ul className="list-disc list-inside text-green-800 space-y-1">
                          {currentWord.examples.map((example, index) => (
                            <li key={index}>{example}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Navigation */}
              <div className="flex justify-between items-center">
                <button
                  onClick={prevWord}
                  disabled={currentIndex === 0}
                  className="px-6 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50"
                >
                  ← Previous
                </button>

                <button
                  onClick={fetchRandomVocabulary}
                  className="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                >
                  New Words
                </button>

                <button
                  onClick={nextWord}
                  disabled={currentIndex === vocabulary.length - 1}
                  className="px-6 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50"
                >
                  Next →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  )
}

export default VocabularyPractice