import {container} from './container'
import {defineParamMultiToken, defineParamToken} from './metadata'
import type {Constructor} from './types'

export function Injectable<T>(token: string, singleton = true) {
  return function <TFunction extends Function>(target: TFunction): void {
    const deps = container.getParamTokens(target)
    container.register(token, () => {
      const args = deps.map(t =>
        Array.isArray(t)
          ? container.resolveAll(t[0])
          : container.resolve(t)
      )
      return new (target as unknown as (new (...args: unknown[]) => T))(...args) as T
    }, singleton)
  }
}

export function Inject(token: string) {
  return function (target: object, _: string | symbol | undefined, index: number): void {
    defineParamToken(target as Constructor, index, token)
  }
}

export function InjectAll(token: string) {
  return function (target: object, _: string | symbol | undefined, index: number): void {
    defineParamMultiToken(target as Constructor, index, token)
  }
}

export function Singleton<T>(token: string) {
  return Injectable<T>(token, true)
}