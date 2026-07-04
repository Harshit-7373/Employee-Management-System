import React from 'react'
import api from '../../utils/api'
import { removeToken } from '../../utils/auth'

const Header = (props) => {
  const username = props.data?.firstName || props.data?.first_name || 'Admin'

  const logOutUser = async () => {
    try {
      await api.post('/auth/logout')
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      // Clear tokens and redirect regardless of API response
      removeToken()
      props.changeUser('')
      window.location.href = '/'
    }
  }


  return (
    <div className='flex items-center justify-between bg-[#1a1a1a]/60 backdrop-blur-sm rounded-2xl p-6 border border-gray-800/50 shadow-xl'>
        <div className='flex items-center gap-4'>
            <div className='w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/30'>
                <svg className='w-7 h-7 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' />
                </svg>
            </div>
            <div>
                <p className='text-gray-400 text-sm font-medium'>Welcome back,</p>
                <h1 className='text-3xl font-bold text-white flex items-center gap-2'>
                    {username}
                    <span className='text-2xl'>👋</span>
                </h1>
            </div>
        </div>
        <button
            onClick={logOutUser}
            className='px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-xl shadow-lg shadow-red-500/30 flex items-center gap-2'
        >
            <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1' />
            </svg>
            Logout
        </button>
    </div>
  )
}

export default Header