import { z } from 'zod'

export const wsDisconnectSchema = z.object({
  connectionId: z.string(),
})

export type WsDisconnect = z.infer<typeof wsDisconnectSchema>
