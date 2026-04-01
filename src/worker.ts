
import '@/infrastructure'

import '@/application'

import {ApplicationListener} from '@/application/listener'
import {container} from '@/infrastructure/_shared'

container.resolve<ApplicationListener>('ApplicationListener').initialize()