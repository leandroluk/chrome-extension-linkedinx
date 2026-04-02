import {container, singleton} from 'tsyringe'

export function singletonAs(...tokens: string[]) {
  return function (target: Parameters<ReturnType<typeof singleton>>[0]) {
    singleton()(target)
    tokens.forEach(token => container.register(token, {useClass: target}))
  }
}
