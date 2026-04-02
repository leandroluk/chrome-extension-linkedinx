import {singletonAs} from '@/application/_shared/decorators/use-case'
import {UseCase} from '@/application/_shared/use-case'
import {LoggerPort} from '@/domain/_shared/ports'
import type {JobEntity} from '@/domain/job/entities/job'
import {inject} from 'tsyringe'

interface ExportJobListCommand {
  jobs: JobEntity[]
}

@singletonAs('ExportJobListUseCase', 'UseCase')
export class ExportJobListUseCase implements UseCase<ExportJobListCommand, void> {
  readonly handles: string[] = []

  constructor(
    @inject('LoggerPort')
    private readonly loggerPort: LoggerPort,
  ) {}

  async execute({jobs}: ExportJobListCommand): Promise<void> {
    this.loggerPort.info(`Exporting ${jobs.length} jobs`)
    const blob = new Blob([JSON.stringify(jobs, null, 2)], {type: 'application/json'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `linkedin-jobs-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }
}