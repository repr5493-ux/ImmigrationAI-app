# Production stage
FROM node:20-alpine AS production

WORKDIR /app

# Copy package files and install production dependencies
COPY package*.json ./ 
RUN npm ci --only=production

# Copy server build
COPY dist ./dist

# Copy frontend build (matches your current build output)
COPY dist/public ./client/dist

# Copy necessary config and shared files
COPY drizzle.config.ts ./ 
COPY shared ./shared

# Expose port
EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:5000/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Start the server
CMD ["node", "dist/index.cjs"]
