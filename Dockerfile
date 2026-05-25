# syntax=docker/dockerfile:1

FROM node:20-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

# Vite loads .env.production automatically during `vite build`
RUN npm run build

FROM node:20-alpine AS runtime

WORKDIR /app

RUN npm install -g serve@14

COPY --from=build /app/dist ./dist

ENV PORT=3000

EXPOSE 3000

# -s: SPA mode — fallback to index.html for client-side routing
CMD ["sh", "-c", "serve -s dist -l ${PORT}"]
