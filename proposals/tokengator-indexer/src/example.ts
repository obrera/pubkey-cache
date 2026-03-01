import { createIndexer } from './indexer'
import { createHeliusResolvers } from './resolvers/helius'

async function demo() {
  const heliusAdapter = {
    async getAssetsByCollection() {
      return { items: [] }
    },
    async getTokenAccounts() {
      return { token_accounts: [] }
    },
  }

  const indexer = createIndexer({
    resolvers: createHeliusResolvers(heliusAdapter),
  })

  await indexer.resolveOne({
    input: {
      config: { collection: 'collection-address' },
      id: 'helius-collection-assets:collection-address',
      kind: 'helius-collection-assets',
    },
    onPage: (page) => {
      console.log('page', page.page, 'items', page.items.length)
      return true
    },
  })
}

void demo()
