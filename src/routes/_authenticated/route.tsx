import { createFileRoute, redirect } from '@tanstack/react-router'
import { AuthenticatedLayout } from '@/components/layout/authenticated-layout'
import { supabase } from '@/lib/supabase'

export const Route = createFileRoute('/_authenticated')({
  beforeLoad: async () => {
    // const { data: { session } } = await supabase.auth.getSession()
    // if (!session) {
    //   throw redirect({
    //     to: '/sign-in',
    //     search: { redirect: window.location.pathname },
    //   })
    // }
  },
  component: AuthenticatedLayout,
})
