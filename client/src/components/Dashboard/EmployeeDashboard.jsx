import React, { useState, useEffect } from 'react'
import Header from '../others/Header'
import TaskListNumbers from '../others/TaskListNumbers'
import TaskList from '../TaskList/TaskList'
import EmployeeDocuments from '../others/EmployeeDocuments'
import api from '../../utils/api'

const EmployeeDashboard = (props) => {
  const [employeeData, setEmployeeData] = useState(props.data)

  useEffect(() => {
    setEmployeeData(props.data)
  }, [props.data])

  const refreshEmployeeData = async () => {
    try {
      const response = await api.get('/auth/me')
      if (response.data.success) {
        setEmployeeData(response.data.user)
      }
    } catch (error) {
      console.error('Failed to refresh employee data:', error)
    }
  }

  return (
    <div className='min-h-screen bg-[#0f0f0f] p-6 md:p-10'>
      <Header changeUser={props.changeUser} data={employeeData} />
      <TaskListNumbers data={employeeData} />
      <TaskList data={employeeData} onTaskUpdate={refreshEmployeeData} />
      <EmployeeDocuments employeeId={employeeData?.id} />
    </div>
  )
}

export default EmployeeDashboard