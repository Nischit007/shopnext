"use client"
import React from 'react'
import Link from 'next/link'

const NotFound = () => {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="max-w-lg w-full text-center">

        {/* 404 Illustration */}
        <div className="relative mb-6">
          <h1 className="text-[140px] sm:text-[180px] font-extrabold tracking-tighter text-gray-200 leading-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="bg-white px-5 py-2 rounded-full shadow-md text-sm font-semibold text-blue-600">
              Page Not Found form App
            </span>
          </div>
        </div>

        {/* Message */}
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
          Oops! Lost in Space?
        </h2>

        <p className="text-gray-500 text-base leading-relaxed mb-8">
          The page you're looking for doesn't exist, has been moved,
          or may have been removed. Don't worry, let's get you back on track.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="w-full sm:w-auto px-7 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all duration-200 shadow-lg shadow-blue-600/20"
          >
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="w-full sm:w-auto px-7 py-3 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:bg-gray-100 transition-all duration-200"
          >
            Go Back
          </button>
        </div>

        {/* Footer */}
        <p className="mt-12 text-sm text-gray-400">
          Error Code: 404
        </p>
      </div>
    </main>
  )
}

export default NotFound
