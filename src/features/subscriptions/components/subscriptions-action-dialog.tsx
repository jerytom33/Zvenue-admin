import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  useCreateSubscription,
  useUpdateSubscription,
} from '../data/subscriptions'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { SelectDropdown } from '@/components/select-dropdown'
import { type Subscription } from '../data/schema'

const formSchema = z.object({
  customerId: z.string().min(1, 'Customer ID is required.'),
  planName: z.string().min(1, 'Plan Name is required.'),
  status: z.enum(['active', 'canceled', 'expired', 'past_due']),
  startDate: z.string().min(1, 'Start Date is required.'),
  endDate: z.string().optional(),
  isEdit: z.boolean(),
})

type SubscriptionForm = z.infer<typeof formSchema>

type SubscriptionActionDialogProps = {
  currentRow?: Subscription
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function SubscriptionsActionDialog({
  currentRow,
  open,
  onOpenChange,
}: SubscriptionActionDialogProps) {
  const isEdit = !!currentRow

  const form = useForm<SubscriptionForm>({
    resolver: zodResolver(formSchema),
    defaultValues: isEdit
      ? {
          customerId: currentRow.customerId,
          planName: currentRow.planName,
          status: currentRow.status,
          startDate: currentRow.startDate.toISOString().split('T')[0],
          endDate: currentRow.endDate ? currentRow.endDate.toISOString().split('T')[0] : '',
          isEdit,
        }
      : {
          customerId: '',
          planName: '',
          status: 'active',
          startDate: new Date().toISOString().split('T')[0],
          endDate: '',
          isEdit,
        },
  })

  const createSubscription = useCreateSubscription()
  const updateSubscription = useUpdateSubscription()

  const onSubmit = (values: SubscriptionForm) => {
    if (isEdit && currentRow) {
      updateSubscription.mutate({
        id: currentRow.id,
        customerId: values.customerId,
        planName: values.planName,
        status: values.status,
        startDate: new Date(values.startDate),
        endDate: values.endDate ? new Date(values.endDate) : null,
      })
    } else {
      createSubscription.mutate({
        customerId: values.customerId,
        planName: values.planName,
        status: values.status,
        startDate: new Date(values.startDate),
        endDate: values.endDate ? new Date(values.endDate) : null,
      })
    }
    form.reset()
    onOpenChange(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(state) => {
        form.reset()
        onOpenChange(state)
      }}
    >
      <DialogContent className='sm:max-w-lg'>
        <DialogHeader className='text-start'>
          <DialogTitle>
            {isEdit ? 'Edit Subscription' : 'Add New Subscription'}
          </DialogTitle>
          <DialogDescription>
            {isEdit ? 'Update the subscription here. ' : 'Create new subscription here. '}
            Click save when you&apos;re done.
          </DialogDescription>
        </DialogHeader>
        <div className='h-105 w-[calc(100%+0.75rem)] overflow-y-auto py-1 pe-3'>
          <Form {...form}>
            <form
              id='subscription-form'
              onSubmit={form.handleSubmit(onSubmit)}
              className='space-y-4 px-0.5'
            >
              <FormField
                control={form.control}
                name='customerId'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center space-y-0 gap-x-4 gap-y-1'>
                    <FormLabel className='col-span-2 text-end'>
                      Customer ID
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder='UUID...'
                        className='col-span-4'
                        autoComplete='off'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='planName'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center space-y-0 gap-x-4 gap-y-1'>
                    <FormLabel className='col-span-2 text-end'>
                      Plan Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder='Premium Plan'
                        className='col-span-4'
                        autoComplete='off'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='status'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center space-y-0 gap-x-4 gap-y-1'>
                    <FormLabel className='col-span-2 text-end'>Status</FormLabel>
                    <SelectDropdown
                      defaultValue={field.value}
                      onValueChange={field.onChange}
                      placeholder='Select status'
                      className='col-span-4'
                      items={[
                        { label: 'Active', value: 'active' },
                        { label: 'Canceled', value: 'canceled' },
                        { label: 'Expired', value: 'expired' },
                        { label: 'Past Due', value: 'past_due' },
                      ]}
                    />
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='startDate'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center space-y-0 gap-x-4 gap-y-1'>
                    <FormLabel className='col-span-2 text-end'>Start Date</FormLabel>
                    <FormControl>
                      <Input
                        type='date'
                        className='col-span-4'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='endDate'
                render={({ field }) => (
                  <FormItem className='grid grid-cols-6 items-center space-y-0 gap-x-4 gap-y-1'>
                    <FormLabel className='col-span-2 text-end'>End Date</FormLabel>
                    <FormControl>
                      <Input
                        type='date'
                        className='col-span-4'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className='col-span-4 col-start-3' />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </div>
        <DialogFooter>
          <Button type='submit' form='subscription-form'>
            Save changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
