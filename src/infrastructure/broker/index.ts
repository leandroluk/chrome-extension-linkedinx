export * from './chrome';
import type {BrokerPort} from '@/domain/_shared/ports/broker';
import {BrokerChromeAdapter} from '@/infrastructure/broker/chrome/adapter';
import {container} from 'tsyringe';

container.registerSingleton<BrokerPort>('BrokerPort', BrokerChromeAdapter);
