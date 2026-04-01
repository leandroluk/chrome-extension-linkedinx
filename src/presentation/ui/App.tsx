import {ExportJobListUseCase} from '@/application/job/export-job-list'
import type {ExtractJobListCommand} from '@/application/job/extract-job-list'
import type {JobEntity} from '@/domain/job/entities/job'
import {container} from '@/infrastructure/_shared'
import {RootLayout} from '@/presentation/ui/components/layout/RootLayout'
import {ExtractionProgress} from '@/presentation/ui/components/organisms/ExtractionProgress'
import {FeatureList, FEATURES} from '@/presentation/ui/components/organisms/FeatureList'
import {JobSearchForm} from '@/presentation/ui/components/organisms/JobSearchForm'
import {useCallback, useState} from 'react'
import {useExtractionActions, useExtractionState} from './contexts/extraction'

enum Screen {
  HOME = 'home',
  JOB_SEARCH_FORM = 'job-search-form',
  JOB_PROGRESS = 'job-progress',
}

export default function App() {
  const [screen, setScreen] = useState<Screen>(Screen.HOME)
  const extraction = useExtractionState()
  const {start, reset} = useExtractionActions()

  const handleFeatureSelect = useCallback((feature: typeof FEATURES[number]) => {
    if (feature.id === 'extract-job-list') {
      setScreen(Screen.JOB_SEARCH_FORM)
    }
  }, [])

  const handleFormSubmit = useCallback((command: ExtractJobListCommand) => {
    setScreen(Screen.JOB_PROGRESS)
    start(command)
  }, [start])

  const handleDownload = useCallback(() => {
    container
      .resolve<ExportJobListUseCase>(ExportJobListUseCase.name)
      .execute({jobs: extraction.jobs as JobEntity[]})
  }, [extraction.jobs])

  const handleBack = useCallback(() => {
    setScreen(Screen.HOME)
    reset()
  }, [reset])

  return (
    <RootLayout>
      {screen === Screen.HOME && (
        <FeatureList onSelect={handleFeatureSelect} className="w-full" />
      )}
      {screen === Screen.JOB_SEARCH_FORM && (
        <JobSearchForm onSubmit={handleFormSubmit} onBack={handleBack} />
      )}
      {screen === Screen.JOB_PROGRESS && (
        <ExtractionProgress
          state={{
            status: extraction.status === 'idle' ? 'running' : extraction.status,
            current: extraction.current,
            total: extraction.total,
            count: extraction.jobs.length,
            error: extraction.error,
          }}
          onDownload={handleDownload}
          onBack={handleBack}
        />
      )}
    </RootLayout>
  )
}