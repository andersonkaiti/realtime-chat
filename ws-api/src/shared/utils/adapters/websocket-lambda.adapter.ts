import type { Controller } from '@application/contracts/controller'
import { container } from '@kernel/di/container'
import type { Constructor } from '@kernel/di/registry'
import type { APIGatewayProxyWebsocketEventV2 } from 'aws-lambda'
import { ZodError } from 'zod'

export function websocketLambdaAdapter(
  implementation: Constructor<Controller>,
) {
  return async (event: APIGatewayProxyWebsocketEventV2) => {
    try {
      const controller = container.resolve(implementation)

      const { connectionId, connectedAt } = event.requestContext
      const body = JSON.parse(event.body ?? '{}')

      await controller.execute({
        body: {
          ...body,
          connectionId,
          connectedAt,
        },
      })

      return {
        statusCode: 200,
      }
    } catch (error) {
      if (error instanceof ZodError) {
        return {
          statusCode: 400,
          message: error.issues.map((issue) => ({
            field: issue.path.join('.'),
          })),
        }
      }

      console.log(error)

      return {
        statusCode: 500,
      }
    }
  }
}
