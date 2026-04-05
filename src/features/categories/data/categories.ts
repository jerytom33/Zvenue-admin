import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase'
import { type Category } from './schema'

// Fetch all categories
export function useCategoriesQuery() {
  return useQuery<Category[]>({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      return (data ?? []).map((row) => ({
        id: row.id,
        name: row.name,
        description: row.description ?? '',
        createdAt: new Date(row.created_at),
        updatedAt: new Date(row.updated_at),
      }))
    },
  })
}

// Create a category
export function useCreateCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (category: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>) => {
      const { data, error } = await supabase.from('categories').insert({
        name: category.name,
        description: category.description,
      }).select().single()

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })
      toast.success('Category created successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to create category: ${error.message}`)
    },
  })
}

// Update a category
export function useUpdateCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, ...category }: Partial<Category> & { id: string }) => {
      const updateData: Record<string, unknown> = {}
      if (category.name !== undefined) updateData.name = category.name
      if (category.description !== undefined) updateData.description = category.description

      const { data, error } = await supabase
        .from('categories')
        .update(updateData)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })
      toast.success('Category updated successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to update category: ${error.message}`)
    },
  })
}

// Delete a category
export function useDeleteCategory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('categories').delete().eq('id', id)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })
      toast.success('Category deleted successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to delete category: ${error.message}`)
    },
  })
}

// Delete multiple categories
export function useDeleteCategories() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (ids: string[]) => {
      const { error } = await supabase.from('categories').delete().in('id', ids)
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['categories'] })
      toast.success('Categories deleted successfully.')
    },
    onError: (error) => {
      toast.error(`Failed to delete categories: ${error.message}`)
    },
  })
}
