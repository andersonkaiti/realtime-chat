import 'reflect-metadata'

import { WsDisconnectController } from '@application/controllers/ws-disconnect.controller'
import { websocketLambdaAdapter } from '@shared/utils/adapters/websocket-lambda.adapter'

export const handler = websocketLambdaAdapter(WsDisconnectController)
