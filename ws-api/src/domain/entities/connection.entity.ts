interface IConnectionParams {
  connectionId: string
  connectedAt: number
}

export class Connection {
  declare public connectionId: string
  declare public connectedAt: number

  constructor(params: IConnectionParams) {
    Object.assign(this, params)
  }
}
