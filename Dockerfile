# Coolify: build pack "Dockerfile", port 4321, persistent storage mounted at /data.
FROM node:26-alpine AS build
WORKDIR /app
RUN npm install -g pnpm@9
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build && pnpm prune --prod

FROM node:26-alpine
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4321 CRM_DB_PATH=/data/crm.db
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./
VOLUME /data
EXPOSE 4321
CMD ["node", "./dist/server/entry.mjs"]
