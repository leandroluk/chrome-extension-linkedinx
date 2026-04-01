import type {LoggerPort} from '@/domain/_shared/ports/logger'
import {Singleton} from '@/infrastructure/_shared'

@Singleton('LoggerStdAdapter')
export class LoggerStdAdapter implements LoggerPort {
  private prefix = `[LinkedInX]`

  setContext(context: string): void {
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

  static create(context: string): LoggerStdAdapter {
    const logger = new LoggerStdAdapter()
    logger.setContext(context)
    return logger
  }
}