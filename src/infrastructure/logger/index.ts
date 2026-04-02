export * from './std';
import type {LoggerPort} from '@/domain/_shared/ports/logger';
import {LoggerStdAdapter} from '@/infrastructure/logger/std';
import {container} from 'tsyringe';

container.registerSingleton<LoggerPort>('LoggerPort', LoggerStdAdapter);
