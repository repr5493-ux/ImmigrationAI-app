# Stage 1: Builder
FROM node:20-alpine AS builder
WORKDIR /app

# Copy all package files
COPY package*.json tsconfig.json ./ 
COPY client/package*.json ./client/ 

# Install all dependencies
RUN npm ci
RUN npm --prefix client ci

# Copy source code
COPY . .

# Build frontend
RUN npm --prefix client run build

# Build backend
RUN npm run build

# Stage 2: Production
FROM node:20-alpine AS production
WORKDIR /app

# Copy package files for production install
COPY package*.json tsconfig.json ./ 
RUN npm ci --only=production

# Copy built backend
COPY --from=builder /app/dist ./dist

# Copy built frontend
COPY --from=builder /app/client/dist ./client/dist

# Copy config/shared files
COPY drizzle.config.ts ./ 
COPY shared ./shared

# Expose port
EXPOSE 5000

# Healthcheck
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:5000/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Start server
CMD ["node", "dist/index.cjs"]
