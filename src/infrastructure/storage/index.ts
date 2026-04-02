export * from './chrome';
import type {StoragePort} from '@/domain/_shared/ports/storage';
import {StorageChromeAdapter} from '@/infrastructure/storage/chrome/adapter';
import {container} from 'tsyringe';

container.registerSingleton<StoragePort>('StoragePort', StorageChromeAdapter);
