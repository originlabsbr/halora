# Documentation site image: static output served by non-root nginx on port 8080.
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY tokens ./tokens
COPY bin ./bin
COPY cdn-archive ./cdn-archive
COPY src ./src
COPY scripts ./scripts
COPY site ./site
COPY assets ./assets
COPY README.md LICENSE CHANGELOG.md CONTRIBUTING.md ./
RUN npm run build && npm run build:site

FROM nginxinc/nginx-unprivileged:1.31.7-alpine-slim
USER root
RUN apk upgrade --no-cache
USER 101
COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY docker/security-headers.conf /etc/nginx/snippets/security-headers.conf
COPY --from=build /app/site-dist /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/healthz || exit 1
