import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import Signup from './components/Auth/Signup'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import LandingPage from './components/LandingPage'
import { AuthContext } from './context/AuthProvider'
import api from './utils/api'
import { saveToken, saveUser, getToken, getUser } from './utils/auth'

const App = () => {
  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [authMode, setAuthMode] = useState('login') // 'login' or 'signup'
  const [showLanding, setShowLanding] = useState(true)
  const [userData, SetUserData] = useContext(AuthContext)

  // Check if user is already logged in on mount
  useEffect(() => {
    const verifyToken = async () => {
      const token = getToken()
      const storedUser = getUser()

      if (token && storedUser) {
        try {
          const response = await api.get('/auth/me')
          if (response.data.success) {
            setUser(response.data.user.role)
            setLoggedInUserData(response.data.user)
            saveUser(response.data.user)
          }
        } catch (error) {
          console.error('Token verification failed:', error)
        }
      }
      setLoading(false)
    }

    verifyToken()
  }, [])

  const handleSignup = async (firstName, email, password) => {
    try {
      setLoading(true)
      const response = await api.post('/auth/signup', { firstName, email, password })

      if (response.data.success) {
        const { token, user: userData } = response.data

        saveToken(token)
        saveUser(userData)

        setUser(userData.role)
        setLoggedInUserData(userData)

        if (userData.role === 'admin') {
          SetUserData(null)
        }

        alert('Account created successfully!')
      }
    } catch (error) {
      console.error('Signup error:', error)
      const message =
        error.response?.data?.message ||
        error.response?.data?.errors?.[0]?.message ||
        'Signup failed. Please try again.'
      alert(message)
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = async (email, password) => {
    try {
      setLoading(true)
      const response = await api.post('/auth/login', { email, password })

      if (response.data.success) {
        const { token, user: userData } = response.data

        saveToken(token)
        saveUser(userData)

        setUser(userData.role)
        setLoggedInUserData(userData)

        if (userData.role === 'admin') {
          SetUserData(null)
        }
      }
    } catch (error) {
      console.error('Login error:', error)
      const message = error.response?.data?.message || 'Invalid credentials'
      alert(message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-[#1C1C1C]">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <>
      {/* ✅ LANDING PAGE FIRST */}
      {showLanding ? (
        <LandingPage
          onLogin={() => {
            setShowLanding(false)
            setAuthMode('login')
          }}
          onSignup={() => {
            setShowLanding(false)
            setAuthMode('signup')
          }}
        />
      ) : (
        <>
          {/* AUTH FLOW */}
          {!user ? (
            authMode === 'login' ? (
              <Login
                handleLogin={handleLogin}
                switchToSignup={() => setAuthMode('signup')}
              />
            ) : (
              <Signup
                handleSignup={handleSignup}
                switchToLogin={() => setAuthMode('login')}
              />
            )
          ) : null}

          {/* DASHBOARD */}
          {user === 'admin' ? (
            <AdminDashboard changeUser={setUser} />
          ) : user === 'employee' ? (
            <EmployeeDashboard changeUser={setUser} data={loggedInUserData} />
          ) : null}
        </>
      )}
    </>
  )
}

export default App