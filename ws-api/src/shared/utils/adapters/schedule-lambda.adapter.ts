import type { Controller } from '@application/contracts/controller'
import { container } from '@kernel/di/container'
import type { Constructor } from '@kernel/di/registry'

export function scheduleLambdaAdapter(implementation: Constructor<Controller>) {
  return async () => {
    try {
      const controller = container.resolve(implementation)

      await controller.execute({ body: {} })
    } catch (error) {
      console.log(error)
    }
  }
}
