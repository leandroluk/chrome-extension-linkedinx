export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  workplaceType?: string;
  description: string;
  url: string;
  postedDate?: string;
  extractedAt: number;
};

export type JobFilters = {
  keywords?: string;
  location?: string;
  remote?: boolean;
};

export type ExtractionResult = {
  jobs: Job[];
  total: number;
  extractedAt: number;
};
