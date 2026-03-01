export type ResolverKind = string

export interface ResolverInput<TConfig = unknown> {
  config: TConfig
  id: string
  kind: ResolverKind
}

export interface ResolverPage<TItem = unknown> {
  items: TItem[]
  page: number
}

export interface ResolverResult {
  errors: string[]
  pages: number
  total: number
}

export interface ResolverContext {
  logger?: Pick<Console, 'debug' | 'error' | 'info' | 'warn'>
  signal?: AbortSignal
}
