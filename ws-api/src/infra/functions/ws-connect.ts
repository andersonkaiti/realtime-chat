import 'reflect-metadata'

import { WsConnectController } from '@application/controllers/ws-connect.controller'
import { websocketLambdaAdapter } from '@shared/utils/adapters/websocket-lambda.adapter'

export const handler = websocketLambdaAdapter(WsConnectController)
