import type {ExtractJobListCommand} from '@/application/job/extract-job-list'
import {MessageTypeEnum} from '@/domain/_shared/enums/message-type'
import type {BrokerPort} from '@/domain/_shared/ports/broker'
import type {JobEntity} from '@/domain/job/entities/job'
import {createContext, useContext, useEffect, useReducer} from 'react'

interface ExtractionState {
  status: 'idle' | 'running' | 'done' | 'error'
  current: number
  total: number
  jobs: JobEntity[]
  error?: string
}

interface ExtractionActions {
  start: (command: ExtractJobListCommand) => void
  reset: () => void
}

type Action =
  | {type: 'START'}
  | {type: 'PROGRESS'; current: number; total: number}
  | {type: 'COMPLETE'; jobs: JobEntity[]}
  | {type: 'ERROR'; error: string}
  | {type: 'RESET'}

const INITIAL: ExtractionState = {
  status: 'idle',
  current: 0,
  total: 0,
  jobs: [],
}

function reducer(state: ExtractionState, {type, ...payload}: Action): ExtractionState {
  switch (type) {
    case 'START': return {...INITIAL, status: 'running'}
    case 'PROGRESS': return {...state, status: 'running', ...payload}
    case 'COMPLETE': return {...state, status: 'done', ...payload}
    case 'ERROR': return {...state, status: 'error', ...payload}
    case 'RESET': return INITIAL
  }
}

const StateContext = createContext<ExtractionState | null>(null)
const ActionsContext = createContext<ExtractionActions | null>(null)

export function ExtractionProvider({
  broker,
  children,
}: {
  broker: BrokerPort
  children: React.ReactNode
}) {
  const [state, dispatch] = useReducer(reducer, INITIAL)

  useEffect(() => {
    let unsubscribe: (() => Promise<void>) | null = null

    broker.subscribe(async message => {
      switch (message.type) {
        case MessageTypeEnum.EXTRACTION_PROGRESS: {
          const {current, total} = message.payload as {current: number; total: number}
          dispatch({type: 'PROGRESS', current, total})
          break
        }
        case MessageTypeEnum.EXTRACTION_COMPLETE: {
          const {jobs} = message.payload as {jobs: JobEntity[]}
          dispatch({type: 'COMPLETE', jobs})
          break
        }
        case MessageTypeEnum.EXTRACTION_ERROR: {
          const {error} = message.payload as {error: string}
          dispatch({type: 'ERROR', error})
          break
        }
      }

      return {success: true}
    }).then(unsub => {unsubscribe = unsub})

    return () => {unsubscribe?.()}
  }, [broker])

  const actions: ExtractionActions = {
    start: (command: ExtractJobListCommand) => {
      dispatch({type: 'START'})
      broker.publish({
        type: MessageTypeEnum.START_JOB_EXTRACTION,
        payload: {command},
      })
    },
    reset: () => dispatch({type: 'RESET'}),
  }

  return (
    <StateContext.Provider value={state} >
      <ActionsContext.Provider value={actions}>
        {children}
      </ActionsContext.Provider>
    </StateContext.Provider>
  )
}

export function useExtractionState(): ExtractionState {
  const context = useContext(StateContext)
  if (!context) throw new Error('useExtractionState() must be used within <ExtractionProvider />')
  return context
}

export function useExtractionActions(): ExtractionActions {
  const context = useContext(ActionsContext)
  if (!context) throw new Error('useExtractionActions() must be used within <ExtractionProvider />')
  return context
}