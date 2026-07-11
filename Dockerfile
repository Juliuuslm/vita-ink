# ============================================
# Stage 1: Build the Astro site
# ============================================
FROM node:20-alpine AS builder

# Set working directory
WORKDIR /app

# Install pnpm (pinned: pnpm 11+ requires Node 22+, builder image is Node 20)
RUN npm install -g pnpm@10

# Copy package files (pnpm-workspace.yaml carries the onlyBuiltDependencies
# allowlist for native postinstall scripts like sharp/esbuild)
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Install dependencies with frozen lockfile
RUN pnpm install --frozen-lockfile

# Copy source code
COPY . .

# Build the Astro site (outputs to dist/)
RUN pnpm build

# ============================================
# Stage 2: Production Nginx server
# ============================================
FROM nginx:1.25-alpine AS production

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/nginx.conf

# Copy built static files from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose port 80 (Nginx default)
EXPOSE 80

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost/ || exit 1

# Start Nginx in foreground
CMD ["nginx", "-g", "daemon off;"]
