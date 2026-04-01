import {defineParamMultiToken, defineParamToken, getParamTokens} from './metadata'

type Factory<T> = () => T

interface Registration<T> {
  factory: Factory<T>
  singleton: boolean
  instance?: T
}

export class Container {
  private static _instance: Container
  private readonly _registry = new Map<string, Registration<unknown>[]>()

  static getInstance(): Container {
    if (!Container._instance) Container._instance = new Container()
    return Container._instance
  }

  register<T>(token: string, factory: Factory<T>, singleton = false): this {
    const existing = this._registry.get(token) ?? []
    existing.push({factory, singleton} as Registration<unknown>)
    this._registry.set(token, existing)
    return this
  }

  resolve<T>(token: string): T {
    const regs = this._registry.get(token)
    if (!regs?.length) throw new Error(`No registration for token: ${String(token)}`)
    const reg = regs[regs.length - 1] as Registration<T>
    if (reg.singleton) {
      reg.instance ??= reg.factory()
      return reg.instance
    }
    return reg.factory()
  }

  resolveAll<T>(token: string): T[] {
    const regs = this._registry.get(token)
    if (!regs?.length) return []
    return regs.map(reg => {
      const r = reg as Registration<T>
      if (r.singleton) {
        r.instance ??= r.factory()
        return r.instance
      }
      return r.factory()
    })
  }

  getParamTokens(target: Function): (string | [string])[] {
    return getParamTokens(target)
  }

  defineParamToken(target: Function, index: number, token: string): void {
    defineParamToken(target, index, token)
  }

  defineParamMultiToken(target: Function, index: number, token: string): void {
    defineParamMultiToken(target, index, token)
  }
}

export const container = Container.getInstance()