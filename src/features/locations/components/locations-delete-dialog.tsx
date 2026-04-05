'use client'

import { useState } from 'react'
import { AlertTriangle } from 'lucide-react'
import { useDeleteLocation } from '../data/locations'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { type Location } from '../data/schema'

type LocationDeleteDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentRow: Location
}

export function LocationsDeleteDialog({
  open,
  onOpenChange,
  currentRow,
}: LocationDeleteDialogProps) {
  const [value, setValue] = useState('')

  const deleteLocation = useDeleteLocation()

  const handleDelete = () => {
    if (value.trim() !== currentRow.name) return

    deleteLocation.mutate(currentRow.id)
    onOpenChange(false)
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      handleConfirm={handleDelete}
      disabled={value.trim() !== currentRow.name}
      title={
        <span className='text-destructive'>
          <AlertTriangle
            className='me-1 inline-block stroke-destructive'
            size={18}
          />{' '}
          Delete Location
        </span>
      }
      desc={
        <div className='space-y-4'>
          <p className='mb-2'>
            Are you sure you want to delete{' '}
            <span className='font-bold'>{currentRow.name}</span>?
            <br />
            This action will permanently remove the location with the role of{' '}
            <span className='font-bold'>
              {''.toUpperCase()}
            </span>{' '}
            from the system. This cannot be undone.
          </p>

          <Label className='my-2'>
            Locationname:
            <Input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder='Enter name to confirm deletion.'
            />
          </Label>

          <Alert variant='destructive'>
            <AlertTitle>Warning!</AlertTitle>
            <AlertDescription>
              Please be careful, this operation can not be rolled back.
            </AlertDescription>
          </Alert>
        </div>
      }
      confirmText='Delete'
      destructive
    />
  )
}
