import { useState } from 'react'
import { type Table } from '@tanstack/react-table'
import { Trash2, UserMinus, UserCheck, Mail } from 'lucide-react'
import { toast } from 'sonner'
import { sleep } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { DataTableBulkActions as BulkActionsToolbar } from '@/components/data-table'
import { type Customer } from '../data/schema'
import { CustomersMultiDeleteDialog } from './customers-multi-delete-dialog'

type DataTableBulkActionsProps = {
  table: Table<any>
}

export function DataTableBulkActions({
  table,
}: DataTableBulkActionsProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const selectedRows = table.getFilteredSelectedRowModel().rows

  const handleBulkStatusChange = (status: 'active' | 'inactive') => {
    const selectedUsers = selectedRows.map((row) => row.original as Customer)
    toast.promise(sleep(2000), {
      loading: `${status === 'active' ? 'Activating' : 'Deactivating'} customers...`,
      success: () => {
        table.resetRowSelection()
        return `${status === 'active' ? 'Activated' : 'Deactivated'} ${selectedUsers.length} customer${selectedUsers.length > 1 ? 's' : ''}`
      },
      error: `Error ${status === 'active' ? 'activating' : 'deactivating'} customers`,
    })
    table.resetRowSelection()
  }

  const handleBulkInvite = () => {
    const selectedUsers = selectedRows.map((row) => row.original as Customer)
    toast.promise(sleep(2000), {
      loading: 'Inviting customers...',
      success: () => {
        table.resetRowSelection()
        return `Invited ${selectedUsers.length} customer${selectedUsers.length > 1 ? 's' : ''}`
      },
      error: 'Error inviting customers',
    })
    table.resetRowSelection()
  }

  return (
    <>
      <BulkActionsToolbar table={table} entityName='customer'>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={handleBulkInvite}
              className='size-8'
              aria-label='Invite selected customers'
              title='Invite selected customers'
            >
              <Mail />
              <span className='sr-only'>Invite selected customers</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Invite selected customers</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={() => handleBulkStatusChange('active')}
              className='size-8'
              aria-label='Activate selected customers'
              title='Activate selected customers'
            >
              <UserCheck />
              <span className='sr-only'>Activate selected customers</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Activate selected customers</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={() => handleBulkStatusChange('inactive')}
              className='size-8'
              aria-label='Deactivate selected customers'
              title='Deactivate selected customers'
            >
              <UserMinus />
              <span className='sr-only'>Deactivate selected customers</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Deactivate selected customers</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='destructive'
              size='icon'
              onClick={() => setShowDeleteConfirm(true)}
              className='size-8'
              aria-label='Delete selected customers'
              title='Delete selected customers'
            >
              <Trash2 />
              <span className='sr-only'>Delete selected customers</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Delete selected customers</p>
          </TooltipContent>
        </Tooltip>
      </BulkActionsToolbar>

      <CustomersMultiDeleteDialog
        table={table}
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
      />
    </>
  )
}
