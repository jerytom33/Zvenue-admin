import { getRouteApi } from '@tanstack/react-router'
import { Loader2 } from 'lucide-react'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { SubscriptionsDialogs } from './components/subscriptions-dialogs'
import { SubscriptionsPrimaryButtons } from './components/subscriptions-primary-buttons'
import { SubscriptionsProvider } from './components/subscriptions-provider'
import { SubscriptionsTable } from './components/subscriptions-table'
import { useSubscriptionsQuery } from './data/subscriptions'

const route = getRouteApi('/_authenticated/subscriptions/')

export function Subscriptions() {
  const search = route.useSearch()
  const navigate = route.useNavigate()
  const { data: subscriptions, isLoading, isError } = useSubscriptionsQuery()

  return (
    <SubscriptionsProvider>
      <Header fixed>
        <Search />
        <div className='ms-auto flex items-center space-x-4'>
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
      </Header>

      <Main className='flex flex-1 flex-col gap-4 sm:gap-6'>
        <div className='flex flex-wrap items-end justify-between gap-2'>
          <div>
            <h2 className='text-2xl font-bold tracking-tight'>Subscription List</h2>
            <p className='text-muted-foreground'>
              Manage your subscriptions and their roles here.
            </p>
          </div>
          <SubscriptionsPrimaryButtons />
        </div>
        {isLoading ? (
          <div className='flex flex-1 items-center justify-center'>
            <Loader2 className='h-8 w-8 animate-spin text-muted-foreground' />
          </div>
        ) : isError ? (
          <div className='flex flex-1 items-center justify-center'>
            <p className='text-muted-foreground'>
              Failed to load subscriptions. Please check your Supabase connection.
            </p>
          </div>
        ) : (
          <SubscriptionsTable data={subscriptions ?? []} search={search} navigate={navigate} />
        )}
      </Main>

      <SubscriptionsDialogs />
    </SubscriptionsProvider>
  )
}
