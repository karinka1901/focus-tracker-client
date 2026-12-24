import {createContext, useContext, useState, type ReactNode } from 'react'

export type AuthContextType = {
    token: string | null
    login: (token: string) => void
    logout: () => void
}

export type AuthProviderProps = {
    children: ReactNode
}


export const AuthContext = createContext<AuthContextType>({
    token: null,
    login: () => {},
    logout: () => {}
})


export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [token, setToken] = useState<string |null>(() =>
  {
    return localStorage.getItem('token')
  })

  return(
    <AuthContext.Provider value={{
        token,
       //login: (newToken) => setToken(newToken),
       login: (newToken) => {
        localStorage.setItem('token', newToken)
        setToken(newToken)
      },
        logout: () => {
            localStorage.removeItem('token')
            setToken(null)
        }
    }}>
        {children}
    </AuthContext.Provider>
  )
}

//hook
export const useAuth = () => {
    return useContext(AuthContext)
}