import 'reflect-metadata'

import '@/infrastructure'

import {ApplicationListener} from '@/application'

import {container} from 'tsyringe'

container.resolve(ApplicationListener).initialize()