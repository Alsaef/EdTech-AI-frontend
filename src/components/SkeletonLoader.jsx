import React from 'react'

const SkeletonLoader = ({ count = 3 }) => {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-gray-200 h-12 rounded animate-pulse"></div>
      ))}
    </div>
  )
}

export default SkeletonLoader
