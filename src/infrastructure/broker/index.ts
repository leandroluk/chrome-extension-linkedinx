export * from './chrome';

import {BrokerPort} from '@/domain/_shared/ports/broker';
import {container} from '@/infrastructure/_shared';
import {BrokerChromeAdapter} from './chrome';

container.register<BrokerPort>('BrokerPort', () => new BrokerChromeAdapter(), true)