import React from 'react'

const TaskListNumbers = ({data}) => {
  if (!data || !data.taskCounts) {
    return null;
  }

  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-8'>
        {/* New Tasks Card */}
        <div className='bg-gradient-to-br from-blue-500/10 to-blue-600/10 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/30 shadow-xl '>
            <div className='flex items-center justify-between mb-4'>
                <div className='w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30'>
                    <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4v16m8-8H4' />
                    </svg>
                </div>
                <div className='px-3 py-1 bg-blue-500/20 rounded-full'>
                    <span className='text-blue-300 text-xs font-bold'>NEW</span>
                </div>
            </div>
            <h2 className='text-4xl font-bold text-white mb-1'>{data.taskCounts.newTask}</h2>
            <h3 className='text-blue-300 text-sm font-semibold'>New Tasks</h3>
        </div>

        {/* Accepted Tasks Card */}
        <div className='bg-gradient-to-br from-yellow-500/10 to-orange-600/10 backdrop-blur-sm rounded-2xl p-6 border border-yellow-500/30 shadow-xl '>
            <div className='flex items-center justify-between mb-4'>
                <div className='w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center shadow-lg shadow-yellow-500/30'>
                    <svg className='w-6 h-6 text-gray-900' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M13 10V3L4 14h7v7l9-11h-7z' />
                    </svg>
                </div>
                <div className='px-3 py-1 bg-yellow-500/20 rounded-full'>
                    <span className='text-yellow-300 text-xs font-bold'>ACTIVE</span>
                </div>
            </div>
            <h2 className='text-4xl font-bold text-white mb-1'>{data.taskCounts.active}</h2>
            <h3 className='text-yellow-300 text-sm font-semibold'>In Progress</h3>
        </div>

        {/* Completed Tasks Card */}
        <div className='bg-gradient-to-br from-green-500/10 to-emerald-600/10 backdrop-blur-sm rounded-2xl p-6 border border-green-500/30 shadow-xl '>
            <div className='flex items-center justify-between mb-4'>
                <div className='w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30'>
                    <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' />
                    </svg>
                </div>
                <div className='px-3 py-1 bg-green-500/20 rounded-full'>
                    <span className='text-green-300 text-xs font-bold'>DONE</span>
                </div>
            </div>
            <h2 className='text-4xl font-bold text-white mb-1'>{data.taskCounts.completed}</h2>
            <h3 className='text-green-300 text-sm font-semibold'>Completed</h3>
        </div>

        {/* Failed Tasks Card */}
        <div className='bg-gradient-to-br from-red-500/10 to-rose-600/10 backdrop-blur-sm rounded-2xl p-6 border border-red-500/30 shadow-xl '>
            <div className='flex items-center justify-between mb-4'>
                <div className='w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/30'>
                    <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
                    </svg>
                </div>
                <div className='px-3 py-1 bg-red-500/20 rounded-full'>
                    <span className='text-red-300 text-xs font-bold'>FAILED</span>
                </div>
            </div>
            <h2 className='text-4xl font-bold text-white mb-1'>{data.taskCounts.failed}</h2>
            <h3 className='text-red-300 text-sm font-semibold'>Failed</h3>
        </div>
    </div>
  )
}

export default TaskListNumbers