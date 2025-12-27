# ---- Bun base image ----
FROM oven/bun:1.1.30-alpine

# ---- System deps ----
RUN apk add --no-cache \
    bash \
    curl \
    ca-certificates \
    tini

# ---- MinIO client (mc) ----
RUN curl -sSL https://dl.min.io/client/mc/release/linux-amd64/mc \
    -o /usr/local/bin/mc && \
    chmod +x /usr/local/bin/mc

# ---- App setup ----
WORKDIR /agent

# Copy dependency files first (layer caching)
COPY bun.lock package.json ./
RUN bun install 

# Copy source
COPY src ./src

# ---- Environment ----
ENV NODE_ENV=production
ENV AGENT_PORT=3000
ENV WORKSPACE_DIR=/workspace

RUN mkdir -p /workspace

EXPOSE 3000

# ---- Init system ----
ENTRYPOINT ["/sbin/tini", "--"]

# ---- Start agent ----
CMD ["bun", "start"]
