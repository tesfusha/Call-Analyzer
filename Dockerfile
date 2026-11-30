FROM node:22-alpine

WORKDIR /app

# Install dependencies needed to build Vite frontend + run Express/tsx server
COPY package.json bun.lock* package-lock.json* ./
RUN npm install --no-audit --no-fund

# Copy application source, build frontend bundle, and prune dev dependencies
COPY . .
RUN npm run build && npm prune --omit=dev && chown -R node:node /app

ENV NODE_ENV=production
ENV PORT=8080

EXPOSE 8080

USER node

CMD ["./node_modules/.bin/tsx", "server.ts"]
