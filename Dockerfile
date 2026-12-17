# Stage 1: Build static bundle with Node.js
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .

RUN npm run build

# Stage 2: Serve static output cleanly with minimal Nginx Alpine
FROM nginx:alpine

RUN rm -rf /usr/share/nginx/html/*

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY runtime-config.json.template /runtime-config.json.template
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["/bin/sh", "-c", "envsubst '${APP_BASE_URL} ${API_BASE_URL} ${VITE_FORM_SUBMIT_SECRET}' < /runtime-config.json.template > /usr/share/nginx/html/runtime-config.json && exec nginx -g 'daemon off;'"]
