import { WebsocketGateway } from '@domain/gateways/websocket.gateway'
import { ConnectionsRepository } from '@domain/repository/connections.repository'
import { Injectable } from '@kernel/decorators/injectable'

@Injectable()
export class WsSendMessageUseCase {
  constructor(
    private readonly connectionsRepository: ConnectionsRepository,
    private readonly websocketGateway: WebsocketGateway,
  ) {}

  async execute({ connectionId, message }: WsSendMessageUseCase.InputDTO) {
    const batches = this.connectionsRepository.findAllInBatches()

    for await (const connections of batches) {
      await Promise.allSettled(
        connections.map((connection) =>
          this.websocketGateway.send({
            connectionId: connection.connectionId,
            payload: {
              connectionId,
              own: connectionId === connection.connectionId,
              message,
            },
          }),
        ),
      )
    }
  }
}

export namespace WsSendMessageUseCase {
  export type InputDTO = {
    connectionId: string
    message: string
  }
}
