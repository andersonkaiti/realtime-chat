import 'reflect-metadata'

import { WsGarbageCollectorController } from '@application/controllers/ws-garbage-collector.controller'
import { scheduleLambdaAdapter } from '@shared/utils/adapters/schedule-lambda.adapter'

export const handler = scheduleLambdaAdapter(WsGarbageCollectorController)
