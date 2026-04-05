import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase'
import { type Location } from './schema'

// Fetch all locations
export function useLocationsQuery() {
  return useQuery<Location[]>({
    queryKey: ['locations'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('locations')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      return (data ?? []).map((row) => ({
        id: row.id,
        name: row.name,
        address: row.address,
        city: row.city,
        country: row.country,
        status: row.status,
        createdAt: new Date(row.created_at),
        updatedAt: new Date(row.updated_at),
      }))
    },
  })
}

// Create a location
export function useCreateLocation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (location: Omit<Location, 'id' | 'createdAt' | 'updatedAt'>) => {
      const { data, error } = await supabase.from('locations').insert({
        name: location.name,
        address: location.address,
        city: location.city,
        country: location.country,
        status: location.status,
      }).select().single()

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['locations'] })
      toast.success('Location created successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to create location: ${error.message}`)
    },
  })
}

// Update a location
export function useUpdateLocation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...location }: Partial<Location> & { id: string }) => {
      const updateData: Record<string, unknown> = {}
      if (location.name !== undefined) updateData.name = location.name
      if (location.address !== undefined) updateData.address = location.address
      if (location.city !== undefined) updateData.city = location.city
      if (location.country !== undefined) updateData.country = location.country
      if (location.status !== undefined) updateData.status = location.status

      const { data, error } = await supabase
        .from('locations')
        .update(updateData)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['locations'] })
      toast.success('Location updated successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to update location: ${error.message}`)
    },
  })
}

// Delete a location
export function useDeleteLocation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('locations').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['locations'] })
      toast.success('Location deleted successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to delete location: ${error.message}`)
    },
  })
}

// Delete multiple locations
export function useDeleteLocations() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (ids: string[]) => {
      const { error } = await supabase.from('locations').delete().in('id', ids)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['locations'] })
      toast.success('Locations deleted successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to delete locations: ${error.message}`)
    },
  })
}
