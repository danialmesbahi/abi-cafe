# Cafe Abi (کافه آبی)

The digital platform of Cafe Abi, an art café in Bushehr: homepage, QR menu, journal,
surveys, voice stories with moderation, the gramophone, and «پشت پیشخوان», the staff's own
designed space with per-person access keys.

**New to the project?** Read [docs/team-workflow-fa.md](docs/team-workflow-fa.md) (setup, branches,
who works where) and [CLAUDE.md](CLAUDE.md) (the rules Claude follows here). The code map lives in
a graphify knowledge graph (`uv tool install graphifyy`) in `graphify-out/`.

```
apps/web            Next.js 16 site + Payload 3 CMS/admin (modular monolith)
packages/tokens     design tokens (CSS + TS)
packages/contracts  public API contracts (zod schemas + zod-free constants)
infra/              local S3 (SeaweedFS) identities
design/             brand references, crops, retouched photos, generation logs
docs/               architecture, design language, staff guide, team workflow (Persian)
.github/            CI (typecheck + unit tests) and the PR checklist
Dockerfile          production image (standalone Next.js)
```

## Run it locally

Requirements: Node 22+, Docker.

```bash
npm install
```

```bash
docker compose up -d
```

```bash
cp apps/web/.env.example apps/web/.env
```

Set `PAYLOAD_SECRET`, `IP_HASH_SALT` and `SEED_ADMIN_PASSWORD` in `apps/web/.env`, then:

```bash
npm run seed
```

(`SEED_DEMO=true npm run seed` also adds clearly marked demo prices, specials and journal posts.)

```bash
npm run dev
```

- Site: http://localhost:3000 (menu: `/menu`, QR entry: `/m/t1`)
- Staff space: http://localhost:3000/counter (sign in with the seeded admin)
- Raw CMS panel (keeper only): http://localhost:3000/admin

Dev mode compiles each page the first time it is opened and skips caching, so it feels slow.
To feel the real speed (static pages in a few milliseconds, instant navigation), run the
production build locally: `npm run preview` (it builds, then serves on port 3000 against
your dev database without running migrations).
- On your phone (same Wi-Fi): `http://<this computer's IP>:3000`. Private network addresses
  are allowed in `next.config.ts` (`allowedDevOrigins`); without that, Next.js blocks its dev
  scripts for the phone and nothing on the page responds to taps.

## Tests

```bash
npm test
```

```bash
npm run test:e2e
```

Unit tests cover Persian text handling, security primitives (form tokens, rate limits, audio
sniffing, origin checks), survey aggregation/CSV, structured-data honesty and API contracts.
Playwright covers QR → menu, item cards and deep links, Persian search, the full survey
flow (with admin results + CSV), voice record → upload → moderation → publication (with a fake
microphone), consent enforcement, microphone-denied state, upload attacks, axe accessibility
on every public page, SEO/GEO endpoints, security headers, and desktop layouts. The menu,
tray, flavour map and a tap-through of the whole site also run in real WebKit with an
iPhone profile (`npx playwright install webkit` once, then `--project=iphone`).

## QR codes

```bash
npm run qr -- --codes t1,t2,t3,bar,poster --survey one-minute
```

Writes bare vector QRs and print-ready A6 table cards (SVG + PDF) to `apps/web/print/`.
Set `NEXT_PUBLIC_SITE_URL` to the real domain first; the script warns when it is localhost.

## Deploy

See [docs/architecture.md](docs/architecture.md#deployment). In short: Postgres + any
S3-compatible bucket (ArvanCloud, MinIO, AWS…), build the Docker image with `DATABASE_URL`
and `PAYLOAD_SECRET` available, run it behind a TLS reverse proxy. Migrations apply on boot.
