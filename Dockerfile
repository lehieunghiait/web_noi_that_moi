# syntax=docker/dockerfile:1
# Web nội thất (Next.js 15 + Payload CMS 3) – build bản standalone.
ARG NODE_IMAGE=node:22-alpine

# ---- deps: cài node_modules đầy đủ ----
FROM ${NODE_IMAGE} AS deps
WORKDIR /app
RUN apk add --no-cache libc6-compat 2>/dev/null || true
COPY package.json package-lock.json ./
RUN npm ci

# ---- builder: build Next + cũng dùng làm image chạy seed/migrate ----
FROM ${NODE_IMAGE} AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1 \
    NEXT_OUTPUT_STANDALONE=1 \
    # Giá trị tạm cho lúc build; khi chạy sẽ lấy từ biến môi trường thật.
    PAYLOAD_SECRET=build-time-placeholder \
    DATABASE_URL=postgres://build:build@127.0.0.1:1/build
RUN npm run build

# ---- runner: image chạy production ----
FROM ${NODE_IMAGE} AS runner
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    MEDIA_DIR=/app/media
RUN addgroup -S -g 1001 nodejs 2>/dev/null || groupadd -g 1001 nodejs; \
    adduser -S -u 1001 -G nodejs nextjs 2>/dev/null || useradd -u 1001 -g nodejs nextjs
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
RUN mkdir -p /app/media /app/.next/cache && chown -R nextjs:nodejs /app/media /app/.next/cache
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
