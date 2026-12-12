import { PostToConnectionCommand } from '@aws-sdk/client-apigatewaymanagementapi'
import { paginateScan } from '@aws-sdk/lib-dynamodb'
import { apiGatewayClient } from '@clients/api-gateway.client.ts'
import { dynamoDBClient } from '@clients/dynamo.client.ts'
import { env } from '@shared/config/env.ts'
import { response } from '@shared/utils/response.ts'
import type { APIGatewayProxyWebsocketEventV2 } from 'aws-lambda'

export async function handler(event: APIGatewayProxyWebsocketEventV2) {
  const paginator = paginateScan(
    {
      client: dynamoDBClient,
    },
    {
      TableName: env.CONNECTIONS_TABLE,
    },
  )

  const { message } = JSON.parse(event.body ?? '{}')

  for await (const { Items = [] } of paginator) {
    await Promise.allSettled(
      Items.map(async (item) => {
        const postToConnectionCommand = new PostToConnectionCommand({
          ConnectionId: item.connectionId,
          Data: JSON.stringify({
            connectionId: event.requestContext.connectionId,
            own: event.requestContext.connectionId === item.connectionId,
            message,
          }),
        })

        await apiGatewayClient.send(postToConnectionCommand)
      }),
    )
  }

  return response({
    statusCode: 200,
  })
}
