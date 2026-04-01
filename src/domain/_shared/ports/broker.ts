export abstract class BrokerPort {
  abstract publish<TMessage, TResponse>(
    message: {
      type: string
      payload?: TMessage
    }
  ): Promise<TResponse>
  abstract subscribe<TPayload, TResponse>(
    handler: (
      message: {
        type: string
        payload?: TPayload
      }
    ) => Promise<TResponse>
  ): Promise<() => Promise<void>>
}