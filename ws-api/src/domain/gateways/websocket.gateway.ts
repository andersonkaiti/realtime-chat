export abstract class WebsocketGateway {
  abstract send(params: WebsocketGateway.SendParams): Promise<void>
  abstract testConnection(
    params: WebsocketGateway.TestConnectionParams,
  ): Promise<void>
}

export namespace WebsocketGateway {
  export type SendParams = {
    connectionId: string
    payload: unknown
  }

  export type TestConnectionParams = {
    connectionId: string
  }
}
