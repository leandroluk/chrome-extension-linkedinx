export * from './chrome';
import type {NavigatorPort} from '@/domain/_shared/ports/navigator';
import {NavigatorChromeAdapter} from '@/infrastructure/navigator/chrome/adapter';
import {container} from 'tsyringe';

container.registerSingleton<NavigatorPort>('NavigatorPort', NavigatorChromeAdapter);
