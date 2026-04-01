export * from './std';
import {LoggerPort} from '@/domain/_shared/ports/logger';
import {container} from '@/infrastructure/_shared';
import {LoggerStdAdapter} from './std/adapter';

container.register<LoggerPort>('LoggerPort', () => new LoggerStdAdapter(), true)