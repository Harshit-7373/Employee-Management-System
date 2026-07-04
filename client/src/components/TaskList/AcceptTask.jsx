import React, { useState } from 'react'
import api from '../../utils/api'

const AcceptTask = ({ data, onTaskUpdate }) => {
    const [loading, setLoading] = useState(false)

    const handleComplete = async () => {
        try {
            setLoading(true)
            const response = await api.put(`/tasks/${data._id}/complete`)

            if (response.data.success) {
                alert('Task completed successfully!')
                if (onTaskUpdate) onTaskUpdate()
            }
        } catch (error) {
            console.error('Complete task error:', error)
            const message = error.response?.data?.message || 'Failed to complete task'
            alert(message)
        } finally {
            setLoading(false)
        }
    }

    const handleFail = async () => {
        try {
            setLoading(true)
            const response = await api.put(`/tasks/${data._id}/fail`)

            if (response.data.success) {
                alert('Task marked as failed')
                if (onTaskUpdate) onTaskUpdate()
            }
        } catch (error) {
            console.error('Fail task error:', error)
            const message = error.response?.data?.message || 'Failed to update task'
            alert(message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='flex-shrink-0 h-full w-[350px] bg-gradient-to-br from-yellow-500/10 to-orange-600/10 backdrop-blur-sm rounded-2xl border border-yellow-500/30 shadow-xl overflow-hidden'>
            {/* Card Header */}
            <div className='bg-gradient-to-r from-yellow-500/20 to-orange-600/20 border-b border-yellow-500/30 p-4'>
                <div className='flex justify-between items-center'>
                    <div className='flex items-center gap-2'>
                        <div className='w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center'>
                            <svg className='w-4 h-4 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M13 10V3L4 14h7v7l9-11h-7z' />
                            </svg>
                        </div>
                        <span className='bg-yellow-500 text-gray-900 text-xs font-bold px-3 py-1 rounded-full shadow-lg'>
                            {data.category}
                        </span>
                    </div>
                    <span className='text-yellow-300 text-xs font-semibold flex items-center gap-1'>
                        <svg className='w-3 h-3' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' />
                        </svg>
                        {data.task_date || data.taskDate}
                    </span>
                </div>
            </div>

            {/* Card Body */}
            <div className='p-5 space-y-4'>
                <div>
                    <h2 className='text-xl font-bold text-white leading-tight mb-2'>{data.task_title || data.taskTitle}</h2>
                    <p className='text-gray-300 text-sm leading-relaxed'>
                        {data.task_description || data.taskDescription}
                    </p>
                </div>

                {/* Status Badge */}
                <div className='flex items-center gap-2 bg-yellow-500/10 rounded-lg p-3 border border-yellow-500/20'>
                    <div className='w-2 h-2 bg-yellow-400 rounded-full'></div>
                    <span className='text-yellow-300 text-xs font-semibold'>IN PROGRESS</span>
                </div>

                {/* Action Buttons */}
                <div className='grid grid-cols-2 gap-3'>
                    <button
                        onClick={handleComplete}
                        disabled={loading}
                        className='py-3 px-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-xl shadow-lg shadow-green-500/30 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed'
                    >
                        {loading ? (
                            <svg className=' h-4 w-4' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                                <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                                <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                            </svg>
                        ) : (
                            <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                            </svg>
                        )}
                        Complete
                    </button>
                    <button
                        onClick={handleFail}
                        disabled={loading}
                        className='py-3 px-4 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-xl shadow-lg shadow-red-500/30 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed'
                    >
                        {loading ? (
                            <svg className=' h-4 w-4' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                                <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                                <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                            </svg>
                        ) : (
                            <svg className='w-4 h-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                            </svg>
                        )}
                        Failed
                    </button>
                </div>
            </div>
        </div>
    )
}

export default AcceptTask