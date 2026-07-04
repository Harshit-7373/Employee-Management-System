import React, { createContext, useEffect, useState } from 'react'
import api from '../utils/api'
import { getToken, getUser } from '../utils/auth'

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
    const [userData, setUserData] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchEmployees = async () => {
            const token = getToken()
            const currentUser = getUser()

            // Only fetch employees if user is admin and has valid token
            if (token && currentUser?.role === 'admin') {
                try {
                    const response = await api.get('/employees')
                    if (response.data.success) {
                        setUserData(response.data.data)
                    }
                } catch (error) {
                    console.error('Failed to fetch employees:', error)
                }
            }
            setLoading(false)
        }

        fetchEmployees()
    }, [])

    return (
        <AuthContext.Provider value={[userData, setUserData]}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider