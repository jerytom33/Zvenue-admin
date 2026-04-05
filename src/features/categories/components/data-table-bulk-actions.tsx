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
import { type Category } from '../data/schema'
import { CategoriesMultiDeleteDialog } from './categories-multi-delete-dialog'

type DataTableBulkActionsProps = {
  table: Table<any>
}

export function DataTableBulkActions({
  table,
}: DataTableBulkActionsProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const selectedRows = table.getFilteredSelectedRowModel().rows

  const handleBulkStatusChange = (status: 'active' | 'inactive') => {
    const selectedList = selectedRows.map((row) => row.original as Category)
    toast.promise(sleep(2000), {
      loading: `${status === 'active' ? 'Activating' : 'Deactivating'} categories...`,
      success: () => {
        table.resetRowSelection()
        return `${status === 'active' ? 'Activated' : 'Deactivated'} ${selectedList.length} category${selectedList.length > 1 ? 's' : ''}`
      },
      error: `Error ${status === 'active' ? 'activating' : 'deactivating'} categories`,
    })
    table.resetRowSelection()
  }

  const handleBulkInvite = () => {
    const selectedList = selectedRows.map((row) => row.original as Category)
    toast.promise(sleep(2000), {
      loading: 'Inviting categories...',
      success: () => {
        table.resetRowSelection()
        return `Invited ${selectedList.length} category${selectedList.length > 1 ? 's' : ''}`
      },
      error: 'Error inviting categories',
    })
    table.resetRowSelection()
  }

  return (
    <>
      <BulkActionsToolbar table={table} entityName='category'>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={handleBulkInvite}
              className='size-8'
              aria-label='Invite selected categories'
              title='Invite selected categories'
            >
              <Mail />
              <span className='sr-only'>Invite selected categories</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Invite selected categories</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={() => handleBulkStatusChange('active')}
              className='size-8'
              aria-label='Activate selected categories'
              title='Activate selected categories'
            >
              <Check />
              <span className='sr-only'>Activate selected categories</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Activate selected categories</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='outline'
              size='icon'
              onClick={() => handleBulkStatusChange('inactive')}
              className='size-8'
              aria-label='Deactivate selected categories'
              title='Deactivate selected categories'
            >
              <X />
              <span className='sr-only'>Deactivate selected categories</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Deactivate selected categories</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant='destructive'
              size='icon'
              onClick={() => setShowDeleteConfirm(true)}
              className='size-8'
              aria-label='Delete selected categories'
              title='Delete selected categories'
            >
              <Trash2 />
              <span className='sr-only'>Delete selected categories</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Delete selected categories</p>
          </TooltipContent>
        </Tooltip>
      </BulkActionsToolbar>

      <CategoriesMultiDeleteDialog
        table={table}
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
      />
    </>
  )
}
