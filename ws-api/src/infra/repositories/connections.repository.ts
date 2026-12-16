import {
  DeleteCommand,
  type DynamoDBDocumentClient,
  PutCommand,
  paginateScan,
} from '@aws-sdk/lib-dynamodb'
import { Connection } from '@domain/entities/connection.entity'
import { ConnectionsRepository } from '@domain/repository/connections.repository'
import { dynamoDBClient } from '@infra/clients/dynamo.client'
import { Injectable } from '@kernel/decorators/injectable'
import { env } from '@shared/config/env'

@Injectable()
export class WsConnectionsRepository extends ConnectionsRepository {
  private readonly dynamoDBClient: DynamoDBDocumentClient = dynamoDBClient

  async create({
    connectionId,
    connectedAt,
  }: ConnectionsRepository.CreateParams): Promise<void> {
    const command = new PutCommand({
      TableName: env.CONNECTIONS_TABLE,
      Item: {
        connectionId,
        connectedAt,
      },
    })

    await this.dynamoDBClient.send(command)
  }

  async delete({
    connectionId,
  }: ConnectionsRepository.DeleteParams): Promise<void> {
    const command = new DeleteCommand({
      TableName: env.CONNECTIONS_TABLE,
      Key: {
        connectionId,
      },
    })

    await this.dynamoDBClient.send(command)
  }

  async *findAllInBatches(): AsyncIterable<Connection[]> {
    const paginator = paginateScan(
      {
        client: this.dynamoDBClient,
      },
      {
        TableName: env.CONNECTIONS_TABLE,
      },
    )

    for await (const { Items = [] } of paginator) {
      yield Items.map(
        (item) =>
          new Connection({
            connectionId: item.connectionId,
            connectedAt: item.connectedAt,
          }),
      )
    }
  }
}
