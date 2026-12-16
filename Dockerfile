# Stage 1: Build static bundle with Node.js
FROM node:20-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .

ARG VITE_API_BASE_URL=""
ARG VITE_FORM_SUBMIT_SECRET=""
ARG VITE_GA_MEASUREMENT_ID=""
ARG VITE_TURNSTILE_SITE_KEY=""

ENV VITE_API_BASE_URL=${VITE_API_BASE_URL} \
    VITE_FORM_SUBMIT_SECRET=${VITE_FORM_SUBMIT_SECRET} \
    VITE_GA_MEASUREMENT_ID=${VITE_GA_MEASUREMENT_ID} \
    VITE_TURNSTILE_SITE_KEY=${VITE_TURNSTILE_SITE_KEY}

RUN npm run build

# Stage 2: Serve static output cleanly with minimal Nginx Alpine
FROM nginx:alpine

RUN rm -rf /usr/share/nginx/html/*

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
