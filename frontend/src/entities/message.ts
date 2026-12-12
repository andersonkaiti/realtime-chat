interface IMessageParams {
  connectionId: string
  own: boolean
  message: string
}

export class Message {
  declare public connectionId: string
  declare public own: boolean
  declare public message: string

  constructor(params: IMessageParams) {
    Object.assign(this, params)
  }
}
