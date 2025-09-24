import React from 'react'
import { Link } from 'react-router-dom'
const NavHome = () => {
  return (
    <React.Fragment>
        <header class="bg-white border-b border-gray-100">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <div class="flex items-center space-x-3">
                    <div class="flex items-center justify-center w-10 h-10 bg-mindwell-purple rounded-xl">
                        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                        </svg>
                    </div>
                    <div>
                        <h1 class="text-xl font-bold text-gray-900">MindWell</h1>
                        <p class="text-sm text-gray-500 -mt-1">Digital Mental Health Support System</p>
                    </div>
                </div>
                
                <div class="flex items-center space-x-6">
                    <Link to={'Student'} class="text-gray-700 hover:text-mindwell-purple font-medium transition-colors duration-200">
                        Student Login
                    </Link>
                    <Link class="text-gray-700 hover:text-mindwell-purple font-medium transition-colors duration-200">
                        Counselor Portal
                    </Link>
                </div>
            </div>
        </div>
    </header>
    </React.Fragment>
  )
}

export default NavHome
