import React from 'react'

const CompleteTask = ({data}) => {
  return (
    <div className='flex-shrink-0 h-full w-[350px] bg-gradient-to-br from-green-500/10 to-emerald-600/10 backdrop-blur-sm rounded-2xl border border-green-500/30 shadow-xl overflow-hidden'>
        {/* Card Header */}
        <div className='bg-gradient-to-r from-green-500/20 to-emerald-600/20 border-b border-green-500/30 p-4'>
            <div className='flex justify-between items-center'>
                <div className='flex items-center gap-2'>
                    <div className='w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center'>
                        <svg className='w-4 h-4 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' />
                        </svg>
                    </div>
                    <span className='bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg'>
                        {data.category}
                    </span>
                </div>
                <span className='text-green-300 text-xs font-semibold flex items-center gap-1'>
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

            {/* Success Badge */}
            <div className='flex items-center justify-center gap-2 bg-green-500/20 rounded-xl p-4 border border-green-500/30'>
                <svg className='w-6 h-6 text-green-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' />
                </svg>
                <span className='text-green-300 text-sm font-bold'>COMPLETED</span>
            </div>
        </div>
    </div>
  )
}

export default CompleteTask