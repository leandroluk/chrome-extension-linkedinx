export * from './chrome';

import {StoragePort} from '@/domain/_shared/ports';
import {container} from '@/infrastructure/_shared';
import {StorageChromeAdapter} from './chrome';

container.register<StoragePort>('StoragePort', () => new StorageChromeAdapter(), true)