import React, { useState } from 'react'
import api from '../../utils/api'

const NewTask = ({ data, onTaskUpdate }) => {
    const [loading, setLoading] = useState(false)

    const handleAccept = async () => {
        try {
            setLoading(true)
            const response = await api.put(`/tasks/${data._id}/accept`)

            if (response.data.success) {
                alert('Task accepted successfully!')
                // Trigger parent component to refresh data
                if (onTaskUpdate) onTaskUpdate()
            }
        } catch (error) {
            console.error('Accept task error:', error)
            const message = error.response?.data?.message || 'Failed to accept task'
            alert(message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='flex-shrink-0 h-full w-[350px] bg-gradient-to-br from-blue-500/10 to-blue-600/10 backdrop-blur-sm rounded-2xl border border-blue-500/30 shadow-xl overflow-hidden'>
            {/* Card Header */}
            <div className='bg-gradient-to-r from-blue-500/20 to-blue-600/20 border-b border-blue-500/30 p-4'>
                <div className='flex justify-between items-center'>
                    <div className='flex items-center gap-2'>
                        <div className='w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center'>
                            <svg className='w-4 h-4 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4v16m8-8H4' />
                            </svg>
                        </div>
                        <span className='bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg'>
                            {data.category}
                        </span>
                    </div>
                    <span className='text-blue-300 text-xs font-semibold flex items-center gap-1'>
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
                <div className='flex items-center gap-2 bg-blue-500/10 rounded-lg p-3 border border-blue-500/20'>
                    <div className='w-2 h-2 bg-blue-400 rounded-full'></div>
                    <span className='text-blue-300 text-xs font-semibold'>NEW TASK</span>
                </div>

                {/* Action Button */}
                <button
                    onClick={handleAccept}
                    disabled={loading}
                    className='w-full py-3 px-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed'
                >
                    {loading ? (
                        <>
                            <svg className='h-4 w-4' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                                <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                                <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                            </svg>
                            Accepting...
                        </>
                    ) : (
                        <>
                            <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' />
                            </svg>
                            Accept Task
                        </>
                    )}
                </button>
            </div>
        </div>
    )
}

export default NewTask