import React from 'react'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'

const MainLayout = ({ children }) => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 ml-64">
        <Topbar />
        <main className="mt-16 p-8 bg-gray-50 min-h-screen">
          {children}
        </main>
      </div>
    </div>
  )
}

export default MainLayout
