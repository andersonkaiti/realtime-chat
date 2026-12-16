import { Controller } from '@application/contracts/controller'
import { WsConnectUseCase } from '@application/use-cases/ws-connect.usecase'
import { Injectable } from '@kernel/decorators/injectable'
import { Schema } from '@kernel/decorators/schema'
import { type Websocket, websocketSchema } from './schemas/websocket.schema'

@Injectable()
@Schema(websocketSchema)
export class WsConnectController extends Controller {
  constructor(private readonly wsConnectUseCase: WsConnectUseCase) {
    super()
  }

  async handle({
    body: { connectionId, connectedAt },
  }: Controller.Request<Websocket>): Promise<void> {
    await this.wsConnectUseCase.execute({
      connectionId,
      connectedAt,
    })
  }
}
