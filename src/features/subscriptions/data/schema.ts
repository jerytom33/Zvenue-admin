import { z } from 'zod'

export const subscriptionSchema = z.object({
  id: z.string(),
  customerId: z.string(),
  planName: z.string(),
  status: z.enum(['active', 'canceled', 'expired', 'past_due']),
  startDate: z.date(),
  endDate: z.date().optional().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export type Subscription = z.infer<typeof subscriptionSchema>
