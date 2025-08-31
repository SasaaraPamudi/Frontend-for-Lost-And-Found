import { createContext, useState, useEffect, ReactNode } from 'react'
import { jwtDecode } from 'jwt-decode'

export interface DecodedToken {
  id: string;
  username: string; 
  role: string;
}


interface AuthContextType {
  user: DecodedToken | null
  setUser: React.Dispatch<React.SetStateAction<DecodedToken | null>>
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  setUser: () => {}
})

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<DecodedToken | null>(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      try {
        const decoded = jwtDecode<DecodedToken>(token)
        setUser(decoded)
      } catch {
        localStorage.removeItem('token')
      }
    }
  }, [])

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}
