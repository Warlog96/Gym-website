import { z } from 'zod'
import { plans } from './gym'

const planIds = new Set(plans.map(plan => plan.id))

export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name.').max(100),
  mobile: z.string().trim().min(10).max(22).refine(value => /^\+?[\d ()-]+$/.test(value) && /^\d{10,15}$/.test(value.replace(/\D/g, '')), 'Enter a valid mobile number.'),
  email: z.union([z.email('Enter a valid email address.').max(200), z.literal('')]),
  goal: z.string().trim().min(2, 'Enter your fitness goal.').max(180),
  plan: z.string().refine(plan => !plan || planIds.has(plan), 'Choose a valid membership.'),
  date: z.union([z.iso.date(), z.literal('')]),
  message: z.string().trim().max(1500),
  intent: z.enum(['general', 'join', 'visit', 'consultation']),
  website: z.literal(''),
}).superRefine((data, context) => {
  if (data.intent === 'join' && !data.plan) context.addIssue({ code: 'custom', path: ['plan'], message: 'Choose a membership.' })
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
  if (data.date && data.date < today) context.addIssue({ code: 'custom', path: ['date'], message: 'Choose today or a later date.' })
})

export type Enquiry = z.infer<typeof enquirySchema>
