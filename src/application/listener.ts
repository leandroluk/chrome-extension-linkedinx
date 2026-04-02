import {UseCase} from '@/application/_shared/use-case'
import {BrokerPort} from '@/domain/_shared/ports/broker'
import {LoggerPort} from '@/domain/_shared/ports/logger'
import {inject, injectAll, singleton} from 'tsyringe'

@singleton()
export class ApplicationListener {
  private readonly useCaseMap = new Map<string, UseCase>()

  constructor(
    @inject('BrokerPort')
    private readonly brokerPort: BrokerPort,
    @inject('LoggerPort')
    private readonly loggerPort: LoggerPort,
    @injectAll('UseCase')
    private readonly useCases: UseCase[],
  ) {
    for (const useCase of this.useCases) {
      for (const type of useCase.handles) {
        this.useCaseMap.set(type, useCase)
      }
    }
  }

  initialize(): Promise<() => Promise<void>> {
    return this.brokerPort.subscribe<unknown, unknown>(async message => {
      const useCase = this.useCaseMap.get(message.type)

      if (!useCase) {
        this.loggerPort.warn(`No use case found for: ${message.type}`)
        throw new Error(`Unknown message type: ${message.type}`)
      }

      try {
        const data = await useCase.execute(message.payload)
        return data
      } catch (err) {
        this.loggerPort.error(`Use case failed: ${message.type}`, err)
        throw err
      }
    })
  }
}