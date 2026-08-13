# Dofek Supplement Automator

Public, multi-user scheduling and dose-recording client for Dofek.

The app owns the user experience, OAuth/PKCE client, bounded materialization,
polling reconciliation, and webhook consumption. Dofek remains the canonical
owner of supplement definitions, nutrients, append-only dose events, and
nutrition projections. This app never stores a second source of truth.

```bash
pnpm install
pnpm test
pnpm typecheck
```

See [`docs/api.md`](docs/api.md) for the external contract.
