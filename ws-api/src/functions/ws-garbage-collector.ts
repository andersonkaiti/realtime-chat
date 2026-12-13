import { GetConnectionCommand } from '@aws-sdk/client-apigatewaymanagementapi'
import { DeleteCommand, paginateScan } from '@aws-sdk/lib-dynamodb'
import { apiGatewayClient } from '@clients/api-gateway.client.ts'
import { dynamoDBClient } from '@clients/dynamo.client.ts'
import { env } from '@shared/config/env.ts'

export async function handler() {
  const paginator = paginateScan(
    {
      client: dynamoDBClient,
    },
    {
      TableName: env.CONNECTIONS_TABLE,
    },
  )

  for await (const { Items = [] } of paginator) {
    await Promise.allSettled(
      Items.map(async (item) => {
        try {
          const postToConnectionCommand = new GetConnectionCommand({
            ConnectionId: item.connectionId,
          })

          await apiGatewayClient.send(postToConnectionCommand)
        } catch {
          const deleteCommand = new DeleteCommand({
            Key: {
              connectionId: item.connectionId,
            },
            TableName: env.CONNECTIONS_TABLE,
          })

          await dynamoDBClient.send(deleteCommand)
        }
      }),
    )
  }
}
