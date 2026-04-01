import type {JobEntity} from '../entities/job';

export abstract class JobRepositoryPort {
  abstract save(jobEntityList: JobEntity[]): Promise<void>;
  abstract getAll(): Promise<JobEntity[]>;
  abstract clear(): Promise<void>;
}