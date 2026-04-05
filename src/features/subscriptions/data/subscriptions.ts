import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase'
import { type Subscription } from './schema'

// Fetch all subscriptions
export function useSubscriptionsQuery() {
  return useQuery<Subscription[]>({
    queryKey: ['subscriptions'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('subscriptions')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      return (data ?? []).map((row) => ({
        id: row.id,
        customerId: row.customer_id,
        planName: row.plan_name,
        status: row.status,
        startDate: new Date(row.start_date),
        endDate: row.end_date ? new Date(row.end_date) : null,
        createdAt: new Date(row.created_at),
        updatedAt: new Date(row.updated_at),
      }))
    },
  })
}

// Create a subscription
export function useCreateSubscription() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (subscription: Omit<Subscription, 'id' | 'createdAt' | 'updatedAt'>) => {
      const { data, error } = await supabase.from('subscriptions').insert({
        customer_id: subscription.customerId,
        plan_name: subscription.planName,
        status: subscription.status,
        start_date: subscription.startDate.toISOString(),
        end_date: subscription.endDate ? subscription.endDate.toISOString() : null,
      }).select().single()

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriptions'] })
      toast.success('Subscription created successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to create subscription: ${error.message}`)
    },
  })
}

// Update a subscription
export function useUpdateSubscription() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...subscription }: Partial<Subscription> & { id: string }) => {
      const updateData: Record<string, unknown> = {}
      if (subscription.customerId !== undefined) updateData.customer_id = subscription.customerId
      if (subscription.planName !== undefined) updateData.plan_name = subscription.planName
      if (subscription.status !== undefined) updateData.status = subscription.status
      if (subscription.startDate !== undefined) updateData.start_date = subscription.startDate.toISOString()
      if (subscription.endDate !== undefined) updateData.end_date = subscription.endDate ? subscription.endDate.toISOString() : null

      const { data, error } = await supabase
        .from('subscriptions')
        .update(updateData)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriptions'] })
      toast.success('Subscription updated successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to update subscription: ${error.message}`)
    },
  })
}

// Delete a subscription
export function useDeleteSubscription() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('subscriptions').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriptions'] })
      toast.success('Subscription deleted successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to delete subscription: ${error.message}`)
    },
  })
}

// Delete multiple subscriptions
export function useDeleteSubscriptions() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (ids: string[]) => {
      const { error } = await supabase.from('subscriptions').delete().in('id', ids)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriptions'] })
      toast.success('Subscriptions deleted successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to delete subscriptions: ${error.message}`)
    },
  })
}
