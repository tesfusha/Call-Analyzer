FROM node:22-alpine

WORKDIR /app

# Install dependencies needed to build Vite frontend + run Express/tsx server
COPY package.json bun.lock* package-lock.json* ./
RUN npm install

# Copy application source and build frontend bundle
COPY . .
RUN npm run build && npm prune --omit=dev

ENV NODE_ENV=production
ENV PORT=8080

EXPOSE 8080

CMD ["npx", "tsx", "server.ts"]
