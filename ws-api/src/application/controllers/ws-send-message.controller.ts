import { Controller } from '@application/contracts/controller'
import { WsSendMessageUseCase } from '@application/use-cases/ws-send-message.usecase'
import { Injectable } from '@kernel/decorators/injectable'
import { Schema } from '@kernel/decorators/schema'
import {
  type WsSendMessage,
  wsSendMessageSchema,
} from './schemas/ws-send-message.schema'

@Injectable()
@Schema(wsSendMessageSchema)
export class WsSendMessageController extends Controller {
  constructor(private readonly wsSendMessageUseCase: WsSendMessageUseCase) {
    super()
  }

  async handle({
    body: { connectionId, message },
  }: Controller.Request<WsSendMessage>): Promise<void> {
    await this.wsSendMessageUseCase.execute({
      connectionId,
      message,
    })
  }
}
