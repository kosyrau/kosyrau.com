# Coolify: build pack "Dockerfile", port 4321, persistent storage mounted at /data, health check path /api/health.
FROM node:26-alpine AS build
WORKDIR /app
RUN npm install -g pnpm@9
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build && pnpm prune --prod

FROM node:26-alpine
WORKDIR /app
# TZ: the owner's day for task dates and the morning digest (Node carries its own time zone data)
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4321 CRM_DB_PATH=/data/crm.db TZ=Asia/Tbilisi
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./
VOLUME /data
EXPOSE 4321
# also starts the CRM's timers right after a deploy; with Coolify's own health check on, give it the path /api/health
HEALTHCHECK --interval=60s --timeout=5s --start-period=20s CMD wget -qO /dev/null http://127.0.0.1:4321/api/health || exit 1
CMD ["node", "./dist/server/entry.mjs"]
