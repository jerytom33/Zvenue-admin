import { getRouteApi } from '@tanstack/react-router'
import { Loader2 } from 'lucide-react'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { LocationsDialogs } from './components/locations-dialogs'
import { LocationsPrimaryButtons } from './components/locations-primary-buttons'
import { LocationsProvider } from './components/locations-provider'
import { LocationsTable } from './components/locations-table'
import { useLocationsQuery } from './data/locations'

const route = getRouteApi('/_authenticated/locations/')

export function Locations() {
  const search = route.useSearch()
  const navigate = route.useNavigate()
  const { data: locations, isLoading, isError } = useLocationsQuery()

  return (
    <LocationsProvider>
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
            <h2 className='text-2xl font-bold tracking-tight'>Location List</h2>
            <p className='text-muted-foreground'>
              Manage your locations and their roles here.
            </p>
          </div>
          <LocationsPrimaryButtons />
        </div>
        {isLoading ? (
          <div className='flex flex-1 items-center justify-center'>
            <Loader2 className='h-8 w-8 animate-spin text-muted-foreground' />
          </div>
        ) : isError ? (
          <div className='flex flex-1 items-center justify-center'>
            <p className='text-muted-foreground'>
              Failed to load locations. Please check your Supabase connection.
            </p>
          </div>
        ) : (
          <LocationsTable data={locations ?? []} search={search} navigate={navigate} />
        )}
      </Main>

      <LocationsDialogs />
    </LocationsProvider>
  )
}
