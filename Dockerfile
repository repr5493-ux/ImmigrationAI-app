# Production stage
FROM node:20-alpine AS production
WORKDIR /app

COPY package*.json tsconfig.json ./
RUN npm ci --only=production

# Copy built server
COPY --from=builder /app/dist ./dist

# Copy built frontend from client/dist, not dist/public
COPY --from=builder /app/client/dist ./client/dist

COPY drizzle.config.ts ./
COPY shared ./shared

EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "const port = process.env.PORT || 5000; require('http').get(`http://localhost:${port}/health`, (r) => { process.exit(r.statusCode === 200 ? 0 : 1); }).on('error', () => process.exit(1));"

CMD ["node", "dist/index.cjs"]
