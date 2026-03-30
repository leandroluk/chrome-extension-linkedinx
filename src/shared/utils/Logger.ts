type LogLevel = 'debug' | 'info' | 'warn' | 'error'

export class Logger {
  private readonly prefix: string

  constructor(context: string) {
    this.prefix = `[LinkedInX:${context}]`
  }

  debug(message: string, ...args: unknown[]): void {
    console.debug(this.prefix, message, ...args)
  }

  info(message: string, ...args: unknown[]): void {
    console.info(this.prefix, message, ...args)
  }

  warn(message: string, ...args: unknown[]): void {
    console.warn(this.prefix, message, ...args)
  }

  error(message: string, ...args: unknown[]): void {
    console.error(this.prefix, message, ...args)
  }

  static create(context: string): Logger {
    return new Logger(context)
  }
}