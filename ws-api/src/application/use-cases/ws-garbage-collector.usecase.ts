import { WebsocketGateway } from '@domain/gateways/websocket.gateway'
import { ConnectionsRepository } from '@domain/repository/connections.repository'
import { Injectable } from '@kernel/decorators/injectable'

@Injectable()
export class WsGarbageCollectorUseCase {
  constructor(
    private readonly connectionsRepository: ConnectionsRepository,
    private readonly websocketGateway: WebsocketGateway,
  ) {}

  async execute() {
    const batches = this.connectionsRepository.findAllInBatches()

    for await (const connections of batches) {
      await Promise.allSettled(
        connections.map(async (connection) => {
          try {
            await this.websocketGateway.testConnection({
              connectionId: connection.connectionId,
            })
          } catch {
            await this.connectionsRepository.delete({
              connectionId: connection.connectionId,
            })
          }
        }),
      )
    }
  }
}
