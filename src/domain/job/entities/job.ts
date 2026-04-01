export class JobEntity {
  id!: string
  title!: string
  company!: string
  location!: string
  url!: string
  postedAt?: string
  jobType?: string
  workModel?: string
  experienceLevel?: string
  easyApply?: boolean
}