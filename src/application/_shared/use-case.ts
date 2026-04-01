export abstract class UseCase<TInput = unknown, TOutput = unknown> {
  abstract readonly handles: string[]
  abstract execute(input: TInput): Promise<TOutput>
}