import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'
import Header from '../others/Header'
import CreateTask from '../others/CreateTask'
import AllTask from '../others/AllTask'
import UploadDocument from '../others/UploadDocument'
import ViewDocuments from '../others/ViewDocuments'

const AdminDashboard = (props) => {
    const [userData] = useContext(AuthContext)
    const [activeTab, setActiveTab] = useState('tasks')

    const handleUploadSuccess = () => {
        console.log('Document uploaded successfully');
    }

    return (
        <div className='min-h-screen w-full bg-[#0f0f0f]'>
            <div className='p-7 overflow-y-auto'>
                <Header changeUser={props.changeUser} />

                {/* Tab Navigation */}
                <div className='flex gap-2 mb-6 bg-[#1c1c1c] p-2 rounded-xl border border-gray-800 w-fit'>
                    <button
                        onClick={() => setActiveTab('tasks')}
                        className={`px-6 py-3 rounded-lg font-semibold  flex items-center gap-2 ${
                            activeTab === 'tasks'
                                ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg'
                                : 'bg-transparent text-gray-400 '
                        }`}
                    >
                        <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4' />
                        </svg>
                        Task Management
                    </button>
                    <button
                        onClick={() => setActiveTab('documents')}
                        className={`px-6 py-3 rounded-lg font-semibold  flex items-center gap-2 ${
                            activeTab === 'documents'
                                ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg'
                                : 'bg-transparent text-gray-400 '
                        }`}
                    >
                        <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z' />
                        </svg>
                        Document Management
                    </button>
                </div>

                {/* Content Area */}
                <div>
                    {activeTab === 'tasks' ? (
                        <>
                            <CreateTask />
                            <AllTask />
                        </>
                    ) : (
                        <div className='grid grid-cols-1 xl:grid-cols-2 gap-5'>
                            <UploadDocument employees={userData} onUploadSuccess={handleUploadSuccess} />
                            <ViewDocuments employees={userData} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default AdminDashboard