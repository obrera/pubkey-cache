# TokenGator Indexer — Minimal API + File Layout (proposal)

## Why this name
`cache` is implementation detail. What we actually do is **index ownership from upstream sources** and optionally persist snapshots.

### Name options
1. **TokenGator Indexer** (recommended)
2. TokenGator Resolver
3. TokenGator Snapshot
4. TokenGator Ownership Index

Recommended npm package name for new repo: `@tokengator/indexer`

---

## Goals
- Minimal public API for fetching ownership data.
- Pluggable resolver architecture so new resolver types can be added without rewriting core.
- Provider-agnostic core (Helius is one plugin, not hard-coded everywhere).
- Compatible with Helius SDK rewrite by isolating provider-specific code behind adapters.

---

## Proposed public API

```ts
import {
  createIndexer,
  defineResolver,
  type Indexer,
  type ResolverContext,
  type ResolverDefinition,
  type ResolverInput,
  type ResolverPage,
  type ResolverResult,
} from '@tokengator/indexer'
```

### Primary methods
- `createIndexer({ resolvers })` → create an engine with resolver registry
- `indexer.resolveOne(input, context)` → run one resolver
- `indexer.resolveMany(inputs, context)` → run many resolvers in sequence

### Extensibility
- Add new resolver types with `defineResolver({ kind, resolve })`.
- Resolver plugins can be grouped by provider (Helius, Solana RPC, custom API, etc).

---

## Minimal file layout

```text
src/
  index.ts
  indexer.ts
  resolver.ts
  types.ts
  resolvers/
    helius.ts   # adapter-only contract + factory stub for new SDK
```

This keeps core API tiny and creates one clear extension point (`defineResolver`).

---

## Notes for the upcoming new repo
- Start with only:
  - `helius-collection-assets`
  - `helius-token-accounts`
- Add storage as a separate adapter package (`@tokengator/indexer-storage-*`) later.
- Keep HTTP server and React hooks out of core package.
