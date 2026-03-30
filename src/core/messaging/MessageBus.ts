import type {Message, MessageResponse} from '@/shared/types/message.types'
import {Logger} from '@/shared/utils/Logger'

const logger = Logger.create('MessageBus')

export class MessageBus {
  static async send<TPayload, TResponse>(
    message: Message<TPayload>,
  ): Promise<MessageResponse<TResponse>> {
    try {
      logger.debug('Sending message', message.type, message.payload)
      const response = await chrome.runtime.sendMessage(message) as MessageResponse<TResponse>
      return response
    } catch (err) {
      logger.error('Failed to send message', err)
      return {success: false, error: String(err)}
    }
  }

  static onMessage<TPayload, TResponse>(
    handler: (
      message: Message<TPayload>,
      sender: chrome.runtime.MessageSender,
    ) => Promise<MessageResponse<TResponse>>,
  ): void {
    chrome.runtime.onMessage.addListener(
      (message, sender, sendResponse) => {
        handler(message as Message<TPayload>, sender)
          .then(sendResponse)
          .catch(err => {
            logger.error('Message handler failed', err)
            sendResponse({success: false, error: String(err)})
          })
        return true
      },
    )
  }
}