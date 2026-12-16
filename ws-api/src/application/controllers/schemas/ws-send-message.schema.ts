import { z } from 'zod'

export const wsSendMessageSchema = z.object({
  connectionId: z.string(),
  message: z.string(),
})

export type WsSendMessage = z.infer<typeof wsSendMessageSchema>
