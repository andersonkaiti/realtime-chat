import {
  GetConnectionCommand,
  PostToConnectionCommand,
} from '@aws-sdk/client-apigatewaymanagementapi'
import { WebsocketGateway } from '@domain/gateways/websocket.gateway'
import { apiGatewayClient } from '@infra/clients/api-gateway.client'
import { Injectable } from '@kernel/decorators/injectable'

@Injectable()
export class ApiGatewayWebsocketGateway extends WebsocketGateway {
  async send({
    connectionId,
    payload,
  }: WebsocketGateway.SendParams): Promise<void> {
    const command = new PostToConnectionCommand({
      ConnectionId: connectionId,
      Data: JSON.stringify(payload),
    })

    await apiGatewayClient.send(command)
  }

  async testConnection({
    connectionId,
  }: WebsocketGateway.TestConnectionParams): Promise<void> {
    const postToConnectionCommand = new GetConnectionCommand({
      ConnectionId: connectionId,
    })

    await apiGatewayClient.send(postToConnectionCommand)
  }
}
