import { Controller } from '@application/contracts/controller'
import { WsDisconnectUseCase } from '@application/use-cases/ws-disconnect.usecase'
import { Injectable } from '@kernel/decorators/injectable'
import { Schema } from '@kernel/decorators/schema'
import {
  type WsDisconnect,
  wsDisconnectSchema,
} from './schemas/ws-disconnect.schema'

@Injectable()
@Schema(wsDisconnectSchema)
export class WsDisconnectController extends Controller {
  constructor(private readonly wsDisconnectUseCase: WsDisconnectUseCase) {
    super()
  }

  async handle({
    body: { connectionId },
  }: Controller.Request<WsDisconnect>): Promise<void> {
    await this.wsDisconnectUseCase.execute({
      connectionId,
    })
  }
}
