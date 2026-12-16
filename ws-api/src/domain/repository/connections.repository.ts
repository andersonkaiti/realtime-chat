import type { Connection } from '@domain/entities/connection.entity'

export abstract class ConnectionsRepository {
  abstract create(params: ConnectionsRepository.CreateParams): Promise<void>
  abstract delete(params: ConnectionsRepository.DeleteParams): Promise<void>
  abstract findAllInBatches(): AsyncIterable<Connection[]>
}

export namespace ConnectionsRepository {
  export type CreateParams = {
    connectionId: string
    connectedAt: number
  }

  export type DeleteParams = {
    connectionId: string
  }
}
