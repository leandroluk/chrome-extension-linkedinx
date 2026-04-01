import {UseCase} from '@/application/_shared/use-case'
import {LoggerPort} from '@/domain/_shared/ports/logger'
import type {JobEntity} from '@/domain/job/entities/job'
import {Inject, Singleton} from '@/infrastructure/_shared/di'

interface ExportJobListCommand {
  jobs: JobEntity[]
}

@Singleton('UseCase')
export class ExportJobListUseCase implements UseCase<ExportJobListCommand, void> {
  readonly handles: string[] = []

  constructor(
    @Inject('LoggerPort')
    private readonly logger: LoggerPort
  ) {}

  async execute({jobs}: ExportJobListCommand): Promise<void> {
    this.logger.info(`Exporting ${jobs.length} jobs`)
    const blob = new Blob([JSON.stringify(jobs, null, 2)], {type: 'application/json'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `linkedin-jobs-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }
}