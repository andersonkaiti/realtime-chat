interface IMessageParams {
  id: string
  connectionId: string
  own: boolean
  message: string
  receivedAt: number
}

export class Message {
  declare public id: string
  declare public connectionId: string
  declare public own: boolean
  declare public message: string
  declare public receivedAt: number

  constructor(params: IMessageParams) {
    Object.assign(this, params)
  }
}
