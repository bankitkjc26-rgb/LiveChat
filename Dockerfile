# ===========================================
# Stage 1: Dependencies và Build
# ===========================================
FROM node:22.15.0-alpine AS deps

# Cài đặt dependencies cần thiết cho alpine
RUN apk add --no-cache libc6-compat

WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./

# Cài đặt dependencies với cache tối ưu
RUN npm ci --only=production && npm cache clean --force

# ===========================================
# Stage 2: Build stage
# ===========================================
FROM node:22.15.0-alpine AS builder

WORKDIR /app

# Copy từ deps stage
COPY --from=deps /app/node_modules ./node_modules
COPY package.json package-lock.json* ./

# Cài đặt tất cả dependencies (bao gồm devDependencies)
RUN npm ci

# Copy source code
COPY . .

# Disable telemetry trong build
ENV NEXT_TELEMETRY_DISABLED 1

# Build application
RUN npm run build
RUN npm run build:widget

# ===========================================
# Stage 3: Production runtime
# ===========================================
FROM node:22.15.0-alpine AS runner

# Cài đặt dependencies cho alpine
RUN apk add --no-cache \
    curl \
    dumb-init

WORKDIR /app

# Tạo user non-root để bảo mật
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy production dependencies
COPY --from=deps /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

# Copy built application
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

# Set environment
ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1
ENV PORT 3000

# Switch to non-root user
USER nextjs

EXPOSE 3000


# Use dumb-init để handle signals properly
ENTRYPOINT ["dumb-init", "--"]

CMD ["node", "server.js"]