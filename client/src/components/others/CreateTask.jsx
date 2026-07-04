import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import api from '../../utils/api'

const CreateTask = () => {
    const [userData, setUserData] = useContext(AuthContext)

    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [category, setCategory] = useState('')
    const [loading, setLoading] = useState(false)

    const submitHandler = async (e) => {
        e.preventDefault()

        // Find employee by first name
        const employee = userData?.find((emp) => emp.firstName === asignTo || emp.first_name === asignTo)

        if (!employee) {
            alert('Employee not found. Please enter a valid employee name.')
            return
        }

        try {
            setLoading(true)
            const response = await api.post('/tasks', {
                employeeId: employee.id,
                taskTitle,
                taskDescription,
                taskDate,
                category
            })

            if (response.data.success) {
                alert('Task created successfully!')

                // Refresh employee data
                const employeesResponse = await api.get('/employees')
                if (employeesResponse.data.success) {
                    setUserData(employeesResponse.data.data)
                }

                // Clear form
                setTaskTitle('')
                setCategory('')
                setAsignTo('')
                setTaskDate('')
                setTaskDescription('')
            }
        } catch (error) {
            console.error('Task creation error:', error)
            console.error('Error details:', error.response?.data)
            const message = error.response?.data?.message || error.response?.data?.errors?.[0]?.message || 'Failed to create task'
            alert(`Error: ${message}`)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='bg-[#1a1a1a] rounded-2xl border border-gray-800/50 shadow-xl overflow-hidden'>
            {/* Header */}
            <div className='bg-gradient-to-r from-emerald-500/10 to-emerald-600/10 border-b border-gray-800/50 p-6'>
                <div className='flex items-center gap-3'>
                    <div className='w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/30'>
                        <svg className='w-6 h-6 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4v16m8-8H4' />
                        </svg>
                    </div>
                    <div>
                        <h2 className='text-2xl font-bold text-white'>Create New Task</h2>
                        <p className='text-gray-400 text-sm'>Assign a new task to your team members</p>
                    </div>
                </div>
            </div>

            {/* Form */}
            <form onSubmit={submitHandler} className='p-6'>
                <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                    {/* Left Column */}
                    <div className='space-y-5'>
                        {/* Task Title */}
                        <div>
                            <label className='block text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2'>
                                <svg className='w-4 h-4 text-emerald-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' />
                                </svg>
                                Task Title
                            </label>
                            <input
                                value={taskTitle}
                                onChange={(e) => setTaskTitle(e.target.value)}
                                required
                                className='w-full py-3 px-4 bg-[#0f0f0f] border border-gray-700 rounded-xl outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20  text-white placeholder:text-gray-500'
                                type="text"
                                placeholder='e.g., Design landing page mockup'
                            />
                        </div>

                        {/* Due Date */}
                        <div>
                            <label className='block text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2'>
                                <svg className='w-4 h-4 text-emerald-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' />
                                </svg>
                                Due Date
                            </label>
                            <input
                                value={taskDate}
                                onChange={(e) => setTaskDate(e.target.value)}
                                required
                                className='w-full py-3 px-4 bg-[#0f0f0f] border border-gray-700 rounded-xl outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20  text-white'
                                type="date"
                            />
                        </div>

                        {/* Assign To */}
                        <div>
                            <label className='block text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2'>
                                <svg className='w-4 h-4 text-emerald-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' />
                                </svg>
                                Assign To
                            </label>
                            <input
                                value={asignTo}
                                onChange={(e) => setAsignTo(e.target.value)}
                                required
                                className='w-full py-3 px-4 bg-[#0f0f0f] border border-gray-700 rounded-xl outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20  text-white placeholder:text-gray-500'
                                type="text"
                                placeholder='Employee first name'
                            />
                        </div>

                        {/* Category */}
                        <div>
                            <label className='block text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2'>
                                <svg className='w-4 h-4 text-emerald-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z' />
                                </svg>
                                Category
                            </label>
                            <input
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                required
                                className='w-full py-3 px-4 bg-[#0f0f0f] border border-gray-700 rounded-xl outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20  text-white placeholder:text-gray-500'
                                type="text"
                                placeholder='e.g., Design, Development, Testing'
                            />
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className='space-y-5'>
                        {/* Description */}
                        <div className='h-full flex flex-col'>
                            <label className='block text-sm font-semibold text-gray-300 mb-2 flex items-center gap-2'>
                                <svg className='w-4 h-4 text-emerald-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16m-7 6h7' />
                                </svg>
                                Task Description
                            </label>
                            <textarea
                                value={taskDescription}
                                onChange={(e) => setTaskDescription(e.target.value)}
                                required
                                className='flex-1 w-full min-h-[280px] py-3 px-4 bg-[#0f0f0f] border border-gray-700 rounded-xl outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20  text-white placeholder:text-gray-500 resize-none'
                                placeholder='Describe the task in detail... Include requirements, deliverables, and any important notes.'
                            ></textarea>
                        </div>
                    </div>
                </div>

                {/* Submit Button */}
                <div className='mt-6 pt-6 border-t border-gray-800/50'>
                    <button
                        type="submit"
                        className='w-full py-4 px-6 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/30 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed'
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <svg className='h-5 w-5 text-white' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                                    <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                                    <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                                </svg>
                                Creating Task...
                            </>
                        ) : (
                            <>
                                <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4v16m8-8H4' />
                                </svg>
                                Create Task
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    )
}

export default CreateTask