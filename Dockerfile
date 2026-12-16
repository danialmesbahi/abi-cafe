# Cafe Abi web platform: production image (Next.js standalone + Payload).
#
# The build statically renders the menu, homepage and journal, so it needs to reach
# the production (or staging) database: pass DATABASE_URL + PAYLOAD_SECRET as build args,
# e.g. from CI secrets. Nothing secret is baked into the final image layers.
#
#   docker build -t abi-web \
#     --build-arg DATABASE_URL=postgres://... \
#     --build-arg PAYLOAD_SECRET=... \
#     --build-arg NEXT_PUBLIC_SITE_URL=https://your-domain .

ARG NODE_VERSION=22-alpine

FROM node:${NODE_VERSION} AS deps
WORKDIR /repo
RUN apk add --no-cache libc6-compat
COPY package.json package-lock.json .npmrc ./
COPY apps/web/package.json apps/web/package.json
COPY packages/tokens/package.json packages/tokens/package.json
COPY packages/contracts/package.json packages/contracts/package.json
COPY apps/games/package.json apps/games/package.json
# Optional npm mirror (e.g. on a server in Iran where registry.npmjs.org is slow).
ARG NPM_REGISTRY
RUN npm ci --no-audit --no-fund ${NPM_REGISTRY:+--registry=$NPM_REGISTRY}
# npm may nest a workspace's own packages (apps/web/node_modules: next, Payload's UI, sharp) instead
# of hoisting them; every stage copies those folders too. They always exist, empty or not.
RUN mkdir -p apps/web/node_modules apps/games/node_modules packages/contracts/node_modules packages/tokens/node_modules

# Migrations and the seed, without a Next build: `--target tools` (used by infra/server).
FROM node:${NODE_VERSION} AS tools
WORKDIR /repo
COPY --from=deps /repo/node_modules ./node_modules
COPY --from=deps /repo/apps/web/node_modules ./apps/web/node_modules
COPY --from=deps /repo/packages/contracts/node_modules ./packages/contracts/node_modules
COPY --from=deps /repo/packages/tokens/node_modules ./packages/tokens/node_modules
COPY . .
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1
CMD ["sh", "-c", "npm run migrate -w @abi/web && npm run seed -w @abi/web"]

FROM node:${NODE_VERSION} AS build
WORKDIR /repo
COPY --from=deps /repo/node_modules ./node_modules
COPY --from=deps /repo/apps/web/node_modules ./apps/web/node_modules
COPY --from=deps /repo/packages/contracts/node_modules ./packages/contracts/node_modules
COPY --from=deps /repo/packages/tokens/node_modules ./packages/tokens/node_modules
COPY . .
ARG DATABASE_URL
ARG PAYLOAD_SECRET
ARG NEXT_PUBLIC_SITE_URL
ARG S3_BUCKET
ARG S3_ENDPOINT
ARG S3_REGION
ARG S3_ACCESS_KEY_ID
ARG S3_SECRET_ACCESS_KEY
ARG S3_FORCE_PATH_STYLE
ARG GOOGLE_SITE_VERIFICATION
ARG BING_SITE_VERIFICATION
ARG GAMES_PUBLIC_URL
ARG ALT_SITE_URLS
ENV NEXT_TELEMETRY_DISABLED=1 \
    GAMES_PUBLIC_URL=${GAMES_PUBLIC_URL} ALT_SITE_URLS=${ALT_SITE_URLS} \
    GOOGLE_SITE_VERIFICATION=${GOOGLE_SITE_VERIFICATION} BING_SITE_VERIFICATION=${BING_SITE_VERIFICATION} \
    DATABASE_URL=${DATABASE_URL} \
    PAYLOAD_SECRET=${PAYLOAD_SECRET} \
    NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL} \
    S3_BUCKET=${S3_BUCKET} S3_ENDPOINT=${S3_ENDPOINT} S3_REGION=${S3_REGION} \
    S3_ACCESS_KEY_ID=${S3_ACCESS_KEY_ID} S3_SECRET_ACCESS_KEY=${S3_SECRET_ACCESS_KEY} \
    S3_FORCE_PATH_STYLE=${S3_FORCE_PATH_STYLE}
# Bring the schema up to date first: the build renders pages from the database.
RUN npm run migrate -w @abi/web && npm run build -w @abi/web

# The game server («بازی‌های آبی»): build it with `--target games`. It needs GAMES_SECRET (or the
# site's PAYLOAD_SECRET) and, to share the café across processes, REDIS_URL.
FROM node:${NODE_VERSION} AS games
WORKDIR /repo
ENV NODE_ENV=production GAMES_PORT=2567
COPY --from=deps /repo/node_modules ./node_modules
COPY --from=deps /repo/apps/games/node_modules ./apps/games/node_modules
COPY --from=deps /repo/packages/contracts/node_modules ./packages/contracts/node_modules
COPY package.json ./
COPY packages/contracts packages/contracts
COPY apps/games apps/games
USER node
EXPOSE 2567
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s CMD wget -qO- http://127.0.0.1:2567/health >/dev/null || exit 1
CMD ["node", "--import", "tsx", "apps/games/src/index.ts"]

FROM node:${NODE_VERSION} AS run
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
RUN addgroup -S abi && adduser -S abi -G abi
COPY --from=build --chown=abi:abi /repo/apps/web/.next/standalone ./
COPY --from=build --chown=abi:abi /repo/apps/web/.next/static ./apps/web/.next/static
COPY --from=build --chown=abi:abi /repo/apps/web/public ./apps/web/public
# Resized images are cached here; the server keeps it in a volume across deploys.
RUN mkdir -p apps/web/.next/cache/images && chown -R abi:abi apps/web/.next/cache
USER abi
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=40s CMD wget -qO- http://127.0.0.1:3000/robots.txt >/dev/null || exit 1
# Migrations run automatically on boot (payload prodMigrations).
CMD ["node", "apps/web/server.js"]
