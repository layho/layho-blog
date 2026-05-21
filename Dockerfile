# --- Build stage ---
FROM node:22-alpine AS builder

WORKDIR /app

# Build dependencies for better-sqlite3 native module
RUN apk add --no-cache python3 make g++

COPY package*.json ./
RUN npm ci --legacy-peer-deps

COPY . .
RUN npm run build

# --- Production stage ---
FROM node:22-alpine AS runner

WORKDIR /app

RUN apk add --no-cache python3 make g++

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Copy only production deps + built app
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

# Ensure DB directory exists
RUN mkdir -p /app/prisma

EXPOSE 3000
CMD ["node", "server.js"]
