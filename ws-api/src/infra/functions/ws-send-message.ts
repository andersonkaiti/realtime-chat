import 'reflect-metadata'

import { WsSendMessageController } from '@application/controllers/ws-send-message.controller'
import { websocketLambdaAdapter } from '@shared/utils/adapters/websocket-lambda.adapter'

export const handler = websocketLambdaAdapter(WsSendMessageController)
