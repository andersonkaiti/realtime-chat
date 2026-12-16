import { ConnectionsRepository } from '@domain/repository/connections.repository'
import { Injectable } from '@kernel/decorators/injectable'

@Injectable()
export class WsDisconnectUseCase {
  constructor(private readonly connectionsRepository: ConnectionsRepository) {}

  async execute({ connectionId }: WsDisconnectUseCase.InputDTO) {
    await this.connectionsRepository.delete({
      connectionId,
    })
  }
}

export namespace WsDisconnectUseCase {
  export type InputDTO = {
    connectionId: string
  }
}
