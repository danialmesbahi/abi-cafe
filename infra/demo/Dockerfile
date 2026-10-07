# syntax=docker/dockerfile:1.7
# A self-contained DEMO of the site for sharing a link (e.g. Render's free plan):
# Postgres runs inside the same container, filled with the demo seed (SEED_DEMO=true) at build
# time; uploads stay on local disk. Every restart goes back to the seeded state, so nothing
# entered on the demo is kept. Not for the real café: production uses ../../Dockerfile.
#
#   docker build -f infra/demo/Dockerfile --build-arg SITE_URL=https://… -t abi-demo .
#   docker run -p 3000:3000 -e PAYLOAD_SECRET=… abi-demo

ARG NODE_VERSION=22-alpine

FROM node:${NODE_VERSION} AS build
WORKDIR /repo
RUN apk add --no-cache libc6-compat postgresql17 openssl
COPY package.json package-lock.json .npmrc ./
COPY apps/web/package.json apps/web/package.json
COPY packages/tokens/package.json packages/tokens/package.json
COPY packages/contracts/package.json packages/contracts/package.json
COPY apps/games/package.json apps/games/package.json
RUN npm ci --no-audit --no-fund
COPY . .
# The public origin is baked into the build (canonical URLs, CSRF). Render passes
# RENDER_EXTERNAL_URL when it has one; otherwise SITE_URL (the name in render.yaml).
ARG SITE_URL=https://abi-cafe-demo.onrender.com
ARG RENDER_EXTERNAL_URL
ARG SEED_ADMIN_EMAIL=admin@abi.local
ARG SEED_ADMIN_PASSWORD
# Seed with NODE_ENV=production so Payload uses migrations, not a dev schema push (which
# would make the server stop at boot and ask on the console).
ENV NEXT_TELEMETRY_DISABLED=1 PGDATA=/var/lib/postgresql/data \
    DATABASE_URL=postgres://abi@127.0.0.1:5432/abi S3_BUCKET= \
    SEED_DEMO=true SEED_ADMIN_EMAIL=${SEED_ADMIN_EMAIL}
RUN mkdir -p /run/postgresql "$PGDATA" && chown -R postgres:postgres /run/postgresql /var/lib/postgresql \
 && su postgres -c "initdb -U abi --auth=trust -D $PGDATA" \
 && su postgres -c "pg_ctl -D $PGDATA -o '-c listen_addresses=127.0.0.1' -w start" \
 && su postgres -c "createdb -U abi -h 127.0.0.1 abi" \
 && export NEXT_PUBLIC_SITE_URL="${RENDER_EXTERNAL_URL:-$SITE_URL}" \
 && export PAYLOAD_SECRET="$(openssl rand -hex 32)" IP_HASH_SALT="$(openssl rand -hex 16)" \
 && export SEED_ADMIN_PASSWORD="${SEED_ADMIN_PASSWORD}" \
 && echo "Demo site URL: $NEXT_PUBLIC_SITE_URL" \
 && NODE_ENV=production npm run migrate -w @abi/web && NODE_ENV=production npm run seed -w @abi/web \
 && npm run build -w @abi/web \
 && su postgres -c "pg_ctl -D $PGDATA -m fast -w stop" \
 && mkdir -p /repo/apps/web/uploads && for d in media staff-photos voices voice-photos member-photos tracks; do \
      [ -d "/repo/apps/web/$d" ] && cp -r "/repo/apps/web/$d" /repo/apps/web/uploads/ || true; done

FROM node:${NODE_VERSION} AS run
RUN apk add --no-cache postgresql17
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0 \
    PGDATA=/var/lib/postgresql/data DATABASE_URL=postgres://abi@127.0.0.1:5432/abi S3_BUCKET= \
    NODE_OPTIONS=--max-old-space-size=320
COPY --from=build --chown=postgres:postgres /var/lib/postgresql /var/lib/postgresql
COPY --from=build --chown=postgres:postgres /repo/apps/web/.next/standalone ./
COPY --from=build --chown=postgres:postgres /repo/apps/web/.next/static ./apps/web/.next/static
COPY --from=build --chown=postgres:postgres /repo/apps/web/public ./apps/web/public
COPY --from=build --chown=postgres:postgres /repo/apps/web/uploads/ ./apps/web/
COPY --chown=postgres:postgres infra/demo/start.sh /start.sh
RUN mkdir -p /run/postgresql && chown postgres:postgres /run/postgresql /app && chmod +x /start.sh
USER postgres
EXPOSE 3000
CMD ["/start.sh"]
