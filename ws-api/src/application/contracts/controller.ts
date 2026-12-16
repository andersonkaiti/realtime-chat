import { getSchema } from '@kernel/decorators/schema'

export abstract class Controller {
  abstract handle(request: Controller.Request): Promise<void>

  async execute(request: Controller.Request): Promise<void> {
    const body = this.validateBody(request.body)

    return this.handle({ ...request, body })
  }

  private validateBody(body: Controller.Request['body']) {
    const schema = getSchema(this)

    if (!schema) {
      return body
    }

    return schema?.parse(body)
  }
}

export namespace Controller {
  export type Request<TBody = Record<string, unknown>> = {
    body: TBody
  }
}
