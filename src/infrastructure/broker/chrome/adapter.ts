import type {BrokerPort} from '@/domain/_shared/ports/broker'

export class BrokerChromeAdapter implements BrokerPort {
  private get isExtensionContext(): boolean {
    return typeof chrome !== 'undefined' && !!chrome.runtime?.onMessage
  }

  async publish<TMessage, TResponse>(message: {
    type: string
    payload?: TMessage
  }): Promise<TResponse> {
    if (!this.isExtensionContext) {
      console.warn('[BrokerChromeAdapter] Not in extension context, ignoring publish', message)
      return undefined as TResponse
    }
    return chrome.runtime.sendMessage(message)
  }

  async subscribe<TPayload, TResponse>(
    handler: (message: {type: string; payload?: TPayload}) => Promise<TResponse>,
  ): Promise<() => Promise<void>> {
    if (!this.isExtensionContext) {
      console.warn('[BrokerChromeAdapter] Not in extension context, ignoring subscribe')
      return Promise.resolve
    }

    const listener = (
      message: {type: string; payload?: TPayload},
      _: chrome.runtime.MessageSender,
      callback: (response: unknown) => void,
    ) => Boolean(handler(message).then(data => callback([null, data])).catch(err => callback([err, null])))

    chrome.runtime.onMessage.addListener(listener)

    return async () => chrome.runtime.onMessage.removeListener(listener)
  }
}