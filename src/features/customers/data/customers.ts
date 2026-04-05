import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase'
import { type Customer } from './schema'

// Fetch all customers
export function useCustomersQuery() {
  return useQuery<Customer[]>({
    queryKey: ['customers'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('customers')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      // Map snake_case DB columns to camelCase schema
      return (data ?? []).map((row) => ({
        id: row.id,
        firstName: row.first_name,
        lastName: row.last_name,
        email: row.email,
        phoneNumber: row.phone_number ?? '',
        status: row.status,
        createdAt: new Date(row.created_at),
        updatedAt: new Date(row.updated_at),
      }))
    },
  })
}

// Create a customer
export function useCreateCustomer() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (customer: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>) => {
      const { data, error } = await supabase.from('customers').insert({
        first_name: customer.firstName,
        last_name: customer.lastName,
        email: customer.email,
        phone_number: customer.phoneNumber,
        status: customer.status,
      }).select().single()

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] })
      toast.success('Customer created successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to create customer: ${error.message}`)
    },
  })
}

// Update a customer
export function useUpdateCustomer() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...customer }: Partial<Customer> & { id: string }) => {
      const updateData: Record<string, unknown> = {}
      if (customer.firstName !== undefined) updateData.first_name = customer.firstName
      if (customer.lastName !== undefined) updateData.last_name = customer.lastName
      if (customer.email !== undefined) updateData.email = customer.email
      if (customer.phoneNumber !== undefined) updateData.phone_number = customer.phoneNumber
      if (customer.status !== undefined) updateData.status = customer.status

      const { data, error } = await supabase
        .from('customers')
        .update(updateData)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] })
      toast.success('Customer updated successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to update customer: ${error.message}`)
    },
  })
}

// Delete a customer
export function useDeleteCustomer() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('customers').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] })
      toast.success('Customer deleted successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to delete customer: ${error.message}`)
    },
  })
}

// Delete multiple customers
export function useDeleteCustomers() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (ids: string[]) => {
      const { error } = await supabase.from('customers').delete().in('id', ids)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] })
      toast.success('Customers deleted successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to delete customers: ${error.message}`)
    },
  })
}
