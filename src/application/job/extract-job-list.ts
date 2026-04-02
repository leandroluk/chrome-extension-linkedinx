import {singletonAs} from '@/application/_shared/decorators/use-case'
import {UseCase} from '@/application/_shared/use-case'
import {MessageTypeEnum} from '@/domain/_shared/enums/message-type'
import {BrokerPort} from '@/domain/_shared/ports/broker'
import {LoggerPort} from '@/domain/_shared/ports/logger'
import {NavigatorPort} from '@/domain/_shared/ports/navigator'
import type {JobEntity} from '@/domain/job/entities/job'
import {inject} from 'tsyringe'

export class ExtractJobListCommand {
  keywords?: string
  location?: string
  sortBy?: 'DD' | 'R'
  datePosted?: '' | 'r86400' | 'r604800' | 'r2592000'
  experienceLevel?: ('1' | '2' | '3' | '4' | '5' | '6')[]
  jobType?: ('F' | 'P' | 'C' | 'I' | 'O')[]
  workModel?: ('1' | '2' | '3')[]
  easyApply?: boolean
  hasVerifications?: boolean
}

export class ScrapePageResult {
  jobs!: JobEntity[]
  hasNextPage!: boolean
}

@singletonAs('ExtractJobListUseCase', 'UseCase')
export class ExtractJobListUseCase implements UseCase<ExtractJobListCommand, JobEntity[]> {
  private readonly pageLoadTimeoutMs = 8_000

  readonly handles = [MessageTypeEnum.START_JOB_EXTRACTION]

  constructor(
    @inject('BrokerPort')
    private readonly brokerPort: BrokerPort,
    @inject('LoggerPort')
    private readonly loggerPort: LoggerPort,
    @inject('NavigatorPort')
    private readonly navigatorPort: NavigatorPort,
  ) {}

  async execute(command: ExtractJobListCommand): Promise<JobEntity[]> {
    await this.navigate(command)
    return this.scrapeAllPages()
  }

  private async navigate(command: ExtractJobListCommand): Promise<void> {
    const url = this.buildUrl(command)
    this.loggerPort.info('Navigating to', url)

    await this.navigatorPort.openTab(url)

    await new Promise<void>((resolve, reject) => {
      const timeout = setTimeout(
        () => reject(new Error('Navigation timeout')),
        this.pageLoadTimeoutMs,
      )

      this.brokerPort.subscribe(async message => {
        if (message.type === MessageTypeEnum.NAVIGATION_READY) {
          clearTimeout(timeout)
          resolve()
        }
        return {success: true}
      })
    })
  }

  private async scrapeAllPages(): Promise<JobEntity[]> {
    const jobs: JobEntity[] = []
    let hasNextPage = true
    let page = 1

    while (hasNextPage) {
      this.loggerPort.info(`Scraping page ${page}`)

      const result = await this.scrapePage()
      jobs.push(...result.jobs)
      hasNextPage = result.hasNextPage

      if (hasNextPage) {
        await this.goToNextPage()
        page++
      }
    }

    this.loggerPort.info(`Total jobs scraped: ${jobs.length}`)
    return jobs
  }

  private async scrapePage(): Promise<ScrapePageResult> {
    return this.brokerPort.publish<undefined, ScrapePageResult>({
      type: MessageTypeEnum.SCRAPE_PAGE,
    })
  }

  private async goToNextPage(): Promise<void> {
    await this.brokerPort.publish({type: MessageTypeEnum.GO_TO_NEXT_PAGE})
    await new Promise(resolve => setTimeout(resolve, 3_000))
  }

  private buildUrl(command: ExtractJobListCommand): string {
    const params = new URLSearchParams()

    if (command.keywords) params.set('keywords', command.keywords)
    if (command.location) params.set('location', command.location)
    if (command.sortBy) params.set('sortBy', command.sortBy)
    if (command.datePosted) params.set('f_TPR', command.datePosted)
    if (command.jobType?.length) params.set('f_JT', command.jobType.join(','))
    if (command.workModel?.length) params.set('f_WT', command.workModel.join(','))
    if (command.experienceLevel?.length) params.set('f_E', command.experienceLevel.join(','))
    if (command.easyApply) params.set('f_AL', 'true')
    if (command.hasVerifications) params.set('f_VJ', 'true')

    return `https://www.linkedin.com/jobs/search?${params.toString()}`
  }
}