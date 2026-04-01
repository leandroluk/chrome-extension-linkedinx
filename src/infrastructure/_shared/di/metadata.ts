type ParamEntry = string | [string]

const paramTokens = new Map<Function, ParamEntry[]>()

export function defineParamToken(target: Function, index: number, token: string): void {
  const tokens = paramTokens.get(target) ?? []
  tokens[index] = token
  paramTokens.set(target, tokens)
}

export function defineParamMultiToken(target: Function, index: number, token: string): void {
  const tokens = paramTokens.get(target) ?? []
  tokens[index] = [token]
  paramTokens.set(target, tokens)
}

export function getParamTokens(target: Function): ParamEntry[] {
  return paramTokens.get(target) ?? []
}