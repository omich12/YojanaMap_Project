import { createContext, useContext, useEffect, useState } from 'react'

import * as api from '../services/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.getCurrentUser()
      .then(setUser)
      .finally(() => setLoading(false))
  }, [])

  async function login(details) {
    const loggedIn = await api.login(details)
    setUser(loggedIn)
    return loggedIn
  }

  async function register(details) {
    const created = await api.register(details)
    setUser(created)
    return created
  }

  async function logout() {
    await api.logout()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  return useContext(AuthContext)
}
