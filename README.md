# Know Your Carrier

**KYC for freight.** Open-source carrier vetting for the US market: cross-links,
history, and explainable fraud-risk flags built on public FMCSA data.

> Status: foundation. No domain features yet — see `openspec/changes/` for what is
> being built and in which order.

## Monorepo

| Workspace    | What                                                  |
| ------------ | ----------------------------------------------------- |
| `apps/web`   | Next.js frontend                                      |
| `apps/api`   | NestJS backend — Swagger at `/docs`                   |
| `packages/*` | shared libraries (planned: `fmcsa-client`, `scoring`) |

## Development

```bash
pnpm install
pnpm --filter api dev   # http://localhost:4000, docs at /docs
pnpm --filter web dev   # http://localhost:3000
```

Checks: `pnpm typecheck · lint · test · build` (repo-wide), `pnpm --filter api test:e2e`.

Specs are managed with [OpenSpec](https://github.com/Fission-AI/OpenSpec) — every change
starts in `openspec/changes/<slug>/` as proposal → design → tasks before any code.

## License

Apache-2.0 — see [LICENSE](LICENSE).
