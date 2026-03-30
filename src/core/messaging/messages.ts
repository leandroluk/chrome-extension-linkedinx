export enum MessageType {
  // job extractor
  START_JOB_EXTRACTION   = 'START_JOB_EXTRACTION',
  JOB_PAGE_SCRAPED       = 'JOB_PAGE_SCRAPED',
  EXTRACTION_PROGRESS    = 'EXTRACTION_PROGRESS',
  EXTRACTION_COMPLETE    = 'EXTRACTION_COMPLETE',
  EXTRACTION_ERROR       = 'EXTRACTION_ERROR',

  // navigation
  NAVIGATE_TO_URL        = 'NAVIGATE_TO_URL',
  NAVIGATION_READY       = 'NAVIGATION_READY',
}

export interface MessagePayloads {
  [MessageType.START_JOB_EXTRACTION]: {filters: Record<string, string>}
  [MessageType.JOB_PAGE_SCRAPED]:     {jobs: unknown[]; page: number}
  [MessageType.EXTRACTION_PROGRESS]:  {current: number; total: number}
  [MessageType.EXTRACTION_COMPLETE]:  {jobs: unknown[]; total: number}
  [MessageType.EXTRACTION_ERROR]:     {message: string}
  [MessageType.NAVIGATE_TO_URL]:      {url: string}
  [MessageType.NAVIGATION_READY]:     undefined
}