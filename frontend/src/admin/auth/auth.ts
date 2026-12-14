import { createContext, useContext } from 'react'

export interface Me {
  id: number
  username: string
  full_name: string
  role: 'superadmin' | 'editor'
  totp_enabled: boolean
  must_change_password: boolean
  csrf_token: string
}

export interface AuthContextValue {
  me: Me | null
  loading: boolean
  setMe: (me: Me | null) => void
  refresh: () => Promise<void>
  logout: () => Promise<void>
}

export const AuthCtx = createContext<AuthContextValue>(null as unknown as AuthContextValue)
export const useAuth = () => useContext(AuthCtx)
