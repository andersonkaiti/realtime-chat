import { Controller } from '@application/contracts/controller'
import { WsGarbageCollectorUseCase } from '@application/use-cases/ws-garbage-collector.usecase'
import { Injectable } from '@kernel/decorators/injectable'

@Injectable()
export class WsGarbageCollectorController extends Controller {
  constructor(
    private readonly wsGarbageCollectorUseCase: WsGarbageCollectorUseCase,
  ) {
    super()
  }

  async handle(): Promise<void> {
    await this.wsGarbageCollectorUseCase.execute()
  }
}
