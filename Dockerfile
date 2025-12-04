# Builder stage
FROM node:20-alpine AS builder
WORKDIR /app

# Copy main package files
COPY package*.json tsconfig.json ./

# Install dependencies
RUN npm ci

# Copy source files
COPY . .

# Build everything (client + server)
RUN npm run build

# Production stage
FROM node:20-alpine AS production
WORKDIR /app

# Copy main package files
COPY package*.json tsconfig.json ./

# Install production dependencies only
RUN npm ci --only=production

# Copy built server
COPY --from=builder /app/dist ./dist

# Copy built frontend
COPY --from=builder /app/dist/public ./client/dist

# Copy config/shared
COPY drizzle.config.ts ./
COPY shared ./shared

# Expose (optional, just for docs; Railway uses $PORT)
EXPOSE 5000

# Healthcheck using PORT env var
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "const port = process.env.PORT || 5000; require('http').get(`http://localhost:${port}/health`, (r) => { process.exit(r.statusCode === 200 ? 0 : 1); }).on('error', () => process.exit(1));"

# Start server
CMD ["node", "dist/index.cjs"]
