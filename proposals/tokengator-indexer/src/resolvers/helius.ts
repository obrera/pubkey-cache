import { defineResolver, ResolverDefinition } from '../resolver'
import { ResolverResult } from '../types'

export const HELIUS_COLLECTION_ASSETS = 'helius-collection-assets'
export const HELIUS_TOKEN_ACCOUNTS = 'helius-token-accounts'

/**
 * Adapter contract to isolate TokenGator from Helius SDK API churn.
 * Implement this contract against the latest Helius SDK in the new repo.
 */
export interface HeliusAdapter {
  getAssetsByCollection(input: {
    collection: string
    limit: number
    page: number
  }): Promise<{ items: unknown[] }>

  getTokenAccounts(input: {
    limit: number
    mint: string
    page: number
  }): Promise<{ token_accounts: unknown[] }>
}

export interface HeliusCollectionConfig {
  collection: string
  limit?: number
}

export interface HeliusTokenAccountsConfig {
  limit?: number
  mint: string
}

export function createHeliusResolvers(adapter: HeliusAdapter): ResolverDefinition[] {
  return [
    defineResolver<HeliusCollectionConfig>({
      kind: HELIUS_COLLECTION_ASSETS,
      async resolve({ onPage, resolver }) {
        const limit = resolver.config.limit ?? 1000
        const collection = resolver.config.collection
        let page = 1
        let pages = 0
        let total = 0

        while (true) {
          const response = await adapter.getAssetsByCollection({
            collection,
            limit,
            page,
          })

          const items = response.items ?? []
          if (!items.length) {
            break
          }

          await onPage({ items, page })

          pages += 1
          total += items.length
          page += 1

          if (items.length < limit) {
            break
          }
        }

        const result: ResolverResult = { errors: [], pages, total }
        return result
      },
    }),

    defineResolver<HeliusTokenAccountsConfig>({
      kind: HELIUS_TOKEN_ACCOUNTS,
      async resolve({ onPage, resolver }) {
        const limit = resolver.config.limit ?? 1000
        const mint = resolver.config.mint
        let page = 1
        let pages = 0
        let total = 0

        while (true) {
          const response = await adapter.getTokenAccounts({
            limit,
            mint,
            page,
          })

          const items = response.token_accounts ?? []
          if (!items.length) {
            break
          }

          await onPage({ items, page })

          pages += 1
          total += items.length
          page += 1

          if (items.length < limit) {
            break
          }
        }

        const result: ResolverResult = { errors: [], pages, total }
        return result
      },
    }),
  ]
}
