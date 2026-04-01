import {FiAlertTriangle, FiCheckCircle, FiDownload, FiRefreshCw} from 'react-icons/fi'
import {Button} from '../atoms/Button'
import {ProgressBar} from '../molecules/ProgressBar'

export interface ExtractionState {
  status: 'running' | 'done' | 'error'
  current: number
  total: number
  count: number
  error?: string
}

interface ExtractionProgressProps {
  state: ExtractionState
  onDownload: () => void
  onBack: () => void
}

export function ExtractionProgress({state, onDownload, onBack}: ExtractionProgressProps) {
  const {status, current, total, count, error} = state

  if (status === 'error') {
    return (
      <div className="flex flex-col items-center gap-4 p-6 text-center">
        <FiAlertTriangle className="text-3xl text-red-500" />
        <p className="text-sm text-red-500">{error ?? 'Ocorreu um erro na extração.'}</p>
        <Button variant="outline" full onClick={onBack}>
          <FiRefreshCw className="mr-2" />
          Tentar novamente
        </Button>
      </div>
    )
  }

  if (status === 'done') {
    return (
      <div className="flex flex-col items-center gap-4 p-6 text-center">
        <FiCheckCircle className="text-3xl text-green-500" />
        <p className="text-sm font-medium">{count} vagas extraídas</p>
        <Button full onClick={onDownload}>
          <FiDownload className="mr-2" />
          Baixar JSON
        </Button>
        <Button variant="outline" full onClick={onBack}>
          <FiRefreshCw className="mr-2" />
          Nova extração
        </Button>
      </div>
    )
  }

  const progress = total > 0 ? Math.round((current / total) * 100) : 0

  return (
    <div className="flex flex-col gap-4 p-6">
      <p className="text-sm font-medium text-center">Extraindo vagas...</p>
      <ProgressBar
        value={progress}
        label={`Página ${current} de ${total || '?'} · ${count} vagas`}
      />
    </div>
  )
}