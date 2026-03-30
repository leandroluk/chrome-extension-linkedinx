import type {ExtractionResult, Job} from './types';

export class JobExporter {
  download(jobs: Job[]): void {
    const result: ExtractionResult = {
      jobs,
      total: jobs.length,
      extractedAt: Date.now(),
    };

    const blob = new Blob([JSON.stringify(result, null, 2)], {
      type: 'application/json',
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `linkedin-jobs-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }
}
