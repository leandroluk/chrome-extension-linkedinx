export * from './chrome';

import {NavigatorPort} from '@/domain/_shared/ports';
import {container} from '@/infrastructure/_shared';
import {NavigatorChromeAdapter} from './chrome';

container.register<NavigatorPort>('NavigatorPort', () => new NavigatorChromeAdapter(), true)