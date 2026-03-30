export interface IFeature {
  readonly id: string
  readonly label: string
  readonly icon: string
  execute(): Promise<void>
}