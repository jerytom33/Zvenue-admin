'use client'

import { useState } from 'react'
import { AlertTriangle } from 'lucide-react'
import { useDeleteSubscription } from '../data/subscriptions'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { type Subscription } from '../data/schema'

type SubscriptionDeleteDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentRow: Subscription
}

export function SubscriptionsDeleteDialog({
  open,
  onOpenChange,
  currentRow,
}: SubscriptionDeleteDialogProps) {
  const [value, setValue] = useState('')

  const deleteSubscription = useDeleteSubscription()

  const handleDelete = () => {
    if (value.trim() !== currentRow.planName) return

    deleteSubscription.mutate(currentRow.id)
    onOpenChange(false)
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      handleConfirm={handleDelete}
      disabled={value.trim() !== currentRow.planName}
      title={
        <span className='text-destructive'>
          <AlertTriangle
            className='me-1 inline-block stroke-destructive'
            size={18}
          />{' '}
          Delete Subscription
        </span>
      }
      desc={
        <div className='space-y-4'>
          <p className='mb-2'>
            Are you sure you want to delete{' '}
            <span className='font-bold'>{currentRow.planName}</span>?
            <br />
            This action will permanently remove the subscription with the role of{' '}
            <span className='font-bold'>
              {''.toUpperCase()}
            </span>{' '}
            from the system. This cannot be undone.
          </p>

          <Label className='my-2'>
            Subscriptionname:
            <Input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder='Enter planName to confirm deletion.'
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
