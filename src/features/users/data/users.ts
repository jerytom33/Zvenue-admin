import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase'
import { type User } from './schema'

// Fetch all users
export function useUsersQuery() {
  return useQuery<User[]>({
    queryKey: ['users'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      // Map snake_case DB columns to camelCase schema
      return (data ?? []).map((row) => ({
        id: row.id,
        firstName: row.first_name,
        lastName: row.last_name,
        username: row.username,
        email: row.email,
        phoneNumber: row.phone_number ?? '',
        status: row.status,
        role: row.role,
        createdAt: new Date(row.created_at),
        updatedAt: new Date(row.updated_at),
      }))
    },
  })
}

// Create a user
export function useCreateUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => {
      const { data, error } = await supabase.from('users').insert({
        first_name: user.firstName,
        last_name: user.lastName,
        username: user.username,
        email: user.email,
        phone_number: user.phoneNumber,
        status: user.status,
        role: user.role,
      }).select().single()

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
      toast.success('User created successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to create user: ${error.message}`)
    },
  })
}

// Update a user
export function useUpdateUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...user }: Partial<User> & { id: string }) => {
      const updateData: Record<string, unknown> = {}
      if (user.firstName !== undefined) updateData.first_name = user.firstName
      if (user.lastName !== undefined) updateData.last_name = user.lastName
      if (user.username !== undefined) updateData.username = user.username
      if (user.email !== undefined) updateData.email = user.email
      if (user.phoneNumber !== undefined) updateData.phone_number = user.phoneNumber
      if (user.status !== undefined) updateData.status = user.status
      if (user.role !== undefined) updateData.role = user.role

      const { data, error } = await supabase
        .from('users')
        .update(updateData)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
      toast.success('User updated successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to update user: ${error.message}`)
    },
  })
}

// Delete a user
export function useDeleteUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('users').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
      toast.success('User deleted successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to delete user: ${error.message}`)
    },
  })
}

// Delete multiple users
export function useDeleteUsers() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (ids: string[]) => {
      const { error } = await supabase.from('users').delete().in('id', ids)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
      toast.success('Users deleted successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to delete users: ${error.message}`)
    },
  })
}
