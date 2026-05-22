import { createContext, useState, useEffect } from 'react'
import api from '../api/client'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [selectedProfile, setSelectedProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    const savedUser = localStorage.getItem('user')
    const savedProfile = localStorage.getItem('selected_profile')
    if (token && savedUser) {
      setUser(JSON.parse(savedUser))
      if (savedProfile) setSelectedProfile(JSON.parse(savedProfile))
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login/', { email, password })
    localStorage.setItem('access_token', data.tokens.access)
    localStorage.setItem('refresh_token', data.tokens.refresh)
    localStorage.setItem('user', JSON.stringify(data.user))
    setUser(data.user)
    return data.user
  }

  const register = async (formData) => {
    const { data } = await api.post('/auth/register/', formData)
    return data
  }

  const logout = () => {
    localStorage.clear()
    setUser(null)
    setSelectedProfile(null)
  }

  const selectProfile = (profile) => {
    setSelectedProfile(profile)
    localStorage.setItem('selected_profile', JSON.stringify(profile))
  }

  return (
    <AuthContext.Provider value={{ user, selectedProfile, loading, login, register, logout, selectProfile }}>
      {!loading && children}
    </AuthContext.Provider>
  )
}
