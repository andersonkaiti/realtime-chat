import { Connection } from '@domain/entities/connection.entity'
import { ConnectionsRepository } from '@domain/repository/connections.repository'
import { Injectable } from '@kernel/decorators/injectable'

@Injectable()
export class WsConnectUseCase {
  constructor(private readonly connectionsRepository: ConnectionsRepository) {}

  async execute({ connectionId, connectedAt }: WsConnectUseCase.InputDTO) {
    const connection = new Connection({
      connectionId,
      connectedAt,
    })

    await this.connectionsRepository.create(connection)
  }
}

export namespace WsConnectUseCase {
  export type InputDTO = {
    connectionId: string
    connectedAt: number
  }
}
