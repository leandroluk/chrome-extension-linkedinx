import {UseCase} from '@/application/_shared/use-case'
import {BrokerPort} from '@/domain/_shared/ports/broker'
import {LoggerPort} from '@/domain/_shared/ports/logger'
import {Inject, InjectAll, Singleton} from '@/infrastructure/_shared'

@Singleton('ApplicationListener')
export class ApplicationListener {
  private readonly useCaseMap = new Map<string, UseCase>()

  constructor(
    @Inject('BrokerPort') private readonly broker: BrokerPort,
    @Inject('LoggerPort') private readonly logger: LoggerPort,
    @InjectAll('UseCase') useCaseList: UseCase[],
  ) {
    for (const useCase of useCaseList) {
      for (const type of useCase.handles) {
        this.useCaseMap.set(type, useCase)
      }
    }
  }

  initialize(): Promise<() => Promise<void>> {
    return this.broker.subscribe<unknown, unknown>(async message => {
      const useCase = this.useCaseMap.get(message.type)

      if (!useCase) {
        this.logger.warn(`No use case found for: ${message.type}`)
        throw new Error(`Unknown message type: ${message.type}`)
      }

      try {
        const data = await useCase.execute(message.payload)
        return data
      } catch (err) {
        this.logger.error(`Use case failed: ${message.type}`, err)
        throw err
      }
    })
  }
}