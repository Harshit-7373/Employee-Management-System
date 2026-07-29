import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {
   const [userData, setUserData] = useContext(AuthContext)

   // Show loading state if data hasn't loaded yet
   if (!userData) {
      return (
         <div className='bg-[#1c1c1c] p-5 rounded mt-5'>
            <div className='text-white text-center py-8'>
               Loading employees...
            </div>
         </div>
      )
   }

   // Show message if no employees exist
   if (userData.length === 0) {
      return (
         <div className='bg-[#1c1c1c] p-5 rounded mt-5'>
            <div className='text-white text-center py-8'>
               No employees found
            </div>
         </div>
      )
   }
   return (
      <div className='bg-white p-5 rounded mt-5'>
         <div className='bg-blue-300 mb-2 py-2 px-4 flex justify-between rounded'>
            <h2 className='text-lg font-medium w-1/5'>Employee Name</h2>
            <h3 className='text-lg font-medium w-1/5'>New Task</h3>
            <h5 className='text-lg font-medium w-1/5'>Active Task</h5>
            <h5 className='text-lg font-medium w-1/5'>Completed</h5>
            <h5 className='text-lg font-medium w-1/5'>Failed</h5>
         </div>
         <div className=''>
            {userData.map(function(elem, idx) {
               return (
                  <div key={idx} className='border-2 border-emerald-500 mb-2 py-2 px-4 flex justify-between rounded'>
                     <h2 className='text-lg text-slate-900 font-semibold w-1/5'>{elem.firstName}</h2>
                     <h3 className='text-lg font-medium w-1/5 text-blue-600'>{elem.taskCounts.newTask}</h3>
                     <h5 className='text-lg font-medium w-1/5 text-amber-400'>{elem.taskCounts.active}</h5>
                     <h5 className='text-lg font-medium w-1/5 text-green-600'>{elem.taskCounts.completed}</h5>
                     <h5 className='text-lg font-medium w-1/5 text-red-500'>{elem.taskCounts.failed}</h5>
                  </div>
               )
            })}
         </div>
        
        
    </div>
  )
}

export default AllTask    