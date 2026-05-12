import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { AuthProvider } from './context/AuthProvider'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import MaterialsList from './pages/MaterialsList'
import CreateMaterial from './pages/CreateMaterial'
import MaterialDetail from './pages/MaterialDetail'
import SpeakingPractice from './pages/SpeakingPractice'
import WritingPractice from './pages/WritingPractice'
import VocabularyPractice from './pages/VocabularyPractice'
import AdminDashboard from './pages/AdminDashboard'
import AdminUsers from './pages/AdminUsers'
import AdminMaterials from './pages/AdminMaterials'
import AdminSpeaking from './pages/AdminSpeaking'
import AdminVocabulary from './pages/AdminVocabulary'
import AdminRoute from './components/AdminRoute'
import Chat from './pages/Chat'

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/materials"
            element={
              <ProtectedRoute>
                <MaterialsList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/materials/create"
            element={
              <ProtectedRoute>
                <CreateMaterial />
              </ProtectedRoute>
            }
          />

          <Route
            path="/materials/:id"
            element={
              <ProtectedRoute>
                <MaterialDetail />
              </ProtectedRoute>
            }
          />

          <Route
            path="/speaking"
            element={
              <ProtectedRoute>
                <SpeakingPractice />
              </ProtectedRoute>
            }
          />

          <Route
            path="/writing"
            element={
              <ProtectedRoute>
                <WritingPractice />
              </ProtectedRoute>
            }
          />

          <Route
            path="/vocabulary"
            element={
              <ProtectedRoute>
                <VocabularyPractice />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/users"
            element={
              <AdminRoute>
                <AdminUsers />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/materials"
            element={
              <AdminRoute>
                <AdminMaterials />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/speaking"
            element={
              <AdminRoute>
                <AdminSpeaking />
              </AdminRoute>
            }
          />

          <Route
            path="/admin/vocabulary"
            element={
              <AdminRoute>
                <AdminVocabulary />
              </AdminRoute>
            }
          />

          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <Chat />
              </ProtectedRoute>
            }
          />

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>

        <ToastContainer position="bottom-right" autoClose={3000} />
      </AuthProvider>
    </Router>
  )
}

export default App
