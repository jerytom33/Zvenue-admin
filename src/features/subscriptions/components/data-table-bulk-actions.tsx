import { useState } from 'react'
import { type Table } from '@tanstack/react-table'
import { Trash2, X, Check, Mail } from 'lucide-react'
import { toast } from 'sonner'
import { sleep } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { DataTableBulkActions as BulkActionsToolbar } from '@/components/data-table'
import { type Subscription } from '../data/schema'
import { SubscriptionsMultiDeleteDialog } from './subscriptions-multi-delete-dialog'

type DataTableBulkActionsProps = {
  table: Table<any>
}

export function DataTableBulkActions({
  table,
}: DataTableBulkActionsProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const selectedRows = table.getFilteredSelectedRowModel().rows

  const handleBulkStatusChange = (status: 'active' | 'inactive') => {
    const selectedList = selectedRows.map((row) => row.original as Subscription)
    toast.promise(sleep(2000), {
      loading: `${status === 'active' ? 'Activating' : 'Deactivating'} subscriptions...`,
      success: () => {
        table.resetRowSelection()
        return `${status === 'active' ? 'Activated' : 'Deactivated'} ${selectedList.length} subscription${selectedList.length > 1 ? 's' : ''}`
      },
      error: `Error ${status === 'active' ? 'activating' : 'deactivating'} subscriptions`,
    })
    table.resetRowSelection()
  }

  const handleBulkInvite = () => {
    const selectedList = selectedRows.map((row) => row.original as Subscription)
    toast.promise(sleep(2000), {
      loading: 'Inviting subscriptions...',
      success: () => {
        table.resetRowSelection()
        return `Invited ${selectedList.length} subscription${selectedList.length > 1 ? 's' : ''}`
      },
      error: 'Error inviting subscriptions',
    })
    table.resetRowSelection()
  }

  return (
    <>
      <BulkActionsToolbar table={table} entityName='subscription'>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={handleBulkInvite}
              className='size-8'
              aria-label='Invite selected subscriptions'
              title='Invite selected subscriptions'
            >
              <Mail />
              <span className='sr-only'>Invite selected subscriptions</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Invite selected subscriptions</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={() => handleBulkStatusChange('active')}
              className='size-8'
              aria-label='Activate selected subscriptions'
              title='Activate selected subscriptions'
            >
              <Check />
              <span className='sr-only'>Activate selected subscriptions</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Activate selected subscriptions</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={() => handleBulkStatusChange('inactive')}
              className='size-8'
              aria-label='Deactivate selected subscriptions'
              title='Deactivate selected subscriptions'
            >
              <X />
              <span className='sr-only'>Deactivate selected subscriptions</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Deactivate selected subscriptions</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='destructive'
              size='icon'
              onClick={() => setShowDeleteConfirm(true)}
              className='size-8'
              aria-label='Delete selected subscriptions'
              title='Delete selected subscriptions'
            >
              <Trash2 />
              <span className='sr-only'>Delete selected subscriptions</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Delete selected subscriptions</p>
          </TooltipContent>
        </Tooltip>
      </BulkActionsToolbar>

      <SubscriptionsMultiDeleteDialog
        table={table}
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
      />
    </>
  )
}
