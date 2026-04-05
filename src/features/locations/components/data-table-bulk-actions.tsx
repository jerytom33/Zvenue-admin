import { useState } from 'react'
import { type Table } from '@tanstack/react-table'
import { Trash2, MapPinOff, MapPin, Mail } from 'lucide-react'
import { toast } from 'sonner'
import { sleep } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { DataTableBulkActions as BulkActionsToolbar } from '@/components/data-table'
import { type Location } from '../data/schema'
import { LocationsMultiDeleteDialog } from './locations-multi-delete-dialog'

type DataTableBulkActionsProps = {
  table: Table<any>
}

export function DataTableBulkActions({
  table,
}: DataTableBulkActionsProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const selectedRows = table.getFilteredSelectedRowModel().rows

  const handleBulkStatusChange = (status: 'active' | 'inactive') => {
    const selectedMapPin = selectedRows.map((row) => row.original as Location)
    toast.promise(sleep(2000), {
      loading: `${status === 'active' ? 'Activating' : 'Deactivating'} locations...`,
      success: () => {
        table.resetRowSelection()
        return `${status === 'active' ? 'Activated' : 'Deactivated'} ${selectedMapPin.length} location${selectedMapPin.length > 1 ? 's' : ''}`
      },
      error: `Error ${status === 'active' ? 'activating' : 'deactivating'} locations`,
    })
    table.resetRowSelection()
  }

  const handleBulkInvite = () => {
    const selectedMapPin = selectedRows.map((row) => row.original as Location)
    toast.promise(sleep(2000), {
      loading: 'Inviting locations...',
      success: () => {
        table.resetRowSelection()
        return `Invited ${selectedMapPin.length} location${selectedMapPin.length > 1 ? 's' : ''}`
      },
      error: 'Error inviting locations',
    })
    table.resetRowSelection()
  }

  return (
    <>
      <BulkActionsToolbar table={table} entityName='location'>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={handleBulkInvite}
              className='size-8'
              aria-label='Invite selected locations'
              title='Invite selected locations'
            >
              <Mail />
              <span className='sr-only'>Invite selected locations</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Invite selected locations</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={() => handleBulkStatusChange('active')}
              className='size-8'
              aria-label='Activate selected locations'
              title='Activate selected locations'
            >
              <MapPin />
              <span className='sr-only'>Activate selected locations</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Activate selected locations</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={() => handleBulkStatusChange('inactive')}
              className='size-8'
              aria-label='Deactivate selected locations'
              title='Deactivate selected locations'
            >
              <MapPinOff />
              <span className='sr-only'>Deactivate selected locations</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Deactivate selected locations</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='destructive'
              size='icon'
              onClick={() => setShowDeleteConfirm(true)}
              className='size-8'
              aria-label='Delete selected locations'
              title='Delete selected locations'
            >
              <Trash2 />
              <span className='sr-only'>Delete selected locations</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Delete selected locations</p>
          </TooltipContent>
        </Tooltip>
      </BulkActionsToolbar>

      <LocationsMultiDeleteDialog
        table={table}
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
      />
    </>
  )
}
