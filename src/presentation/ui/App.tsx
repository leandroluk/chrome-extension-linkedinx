import {ExportJobListUseCase} from '@/application'
import {JobEntity} from '@/domain/job/entities/job'
import {RootLayout} from '@/presentation/ui/components/layout/RootLayout'
import {ExtractionProgress} from '@/presentation/ui/components/organisms/ExtractionProgress'
import {FeatureList} from '@/presentation/ui/components/organisms/FeatureList'
import {JobSearchForm} from '@/presentation/ui/components/organisms/JobSearchForm'
import {useCallback, useState} from 'react'
import {container} from 'tsyringe'
import {useExtractionActions, useExtractionState} from './contexts/extraction'
import {Screen} from './screens'


export default function App() {
  const [screen, setScreen] = useState<Screen>(Screen.HOME)
  const extraction = useExtractionState()
  const {start, reset} = useExtractionActions()

  const handleBack = useCallback(() => {
    setScreen(Screen.HOME)
    reset()
  }, [reset])

  return (
    <RootLayout>
      {screen === Screen.HOME && (
        <FeatureList
          onSelect={feature => setScreen(feature.id)}
          className="w-full"
        />
      )}
      {screen === Screen.JOB_SEARCH_FORM && (
        <JobSearchForm
          onSubmit={command => [setScreen(Screen.JOB_PROGRESS), start(command)]}
          onBack={handleBack}
        />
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
          onDownload={() => container
            .resolve<ExportJobListUseCase>('ExportJobListUseCase')
            .execute({jobs: extraction.jobs as JobEntity[]})}
          onBack={handleBack}
        />
      )}
    </RootLayout>
  )
}