import { type User } from '@supabase/supabase-js'
import { create } from 'zustand'
import { supabase } from '@/lib/supabase'

interface AuthState {
  auth: {
    user: User | null
    setUser: (user: User | null) => void
    isLoading: boolean
    setIsLoading: (loading: boolean) => void
    signOut: () => Promise<void>
  }
}

export const useAuthStore = create<AuthState>()((set) => ({
  auth: {
    user: null,
    isLoading: true,
    setUser: (user) =>
      set((state) => ({ ...state, auth: { ...state.auth, user } })),
    setIsLoading: (isLoading) =>
      set((state) => ({ ...state, auth: { ...state.auth, isLoading } })),
    signOut: async () => {
      await supabase.auth.signOut()
      set((state) => ({
        ...state,
        auth: { ...state.auth, user: null },
      }))
    },
  },
}))

// Initialize auth listener
supabase.auth.onAuthStateChange((_event, session) => {
  useAuthStore.getState().auth.setUser(session?.user ?? null)
  useAuthStore.getState().auth.setIsLoading(false)
})

// Check initial session
supabase.auth.getSession().then(({ data: { session } }) => {
  useAuthStore.getState().auth.setUser(session?.user ?? null)
  useAuthStore.getState().auth.setIsLoading(false)
})
