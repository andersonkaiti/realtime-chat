import { z } from 'zod'

export const websocketSchema = z.object({
  connectionId: z.string(),
  connectedAt: z.number(),
})

export type Websocket = z.infer<typeof websocketSchema>
