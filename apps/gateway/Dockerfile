FROM node:18-alpine

RUN apk add --no-cache python3 make g++

WORKDIR /app

COPY package*.json ./
COPY pnpm-workspace.yaml ./
COPY tsconfig.json ./
COPY apps/gateway/package.json ./apps/gateway/
COPY apps/gateway/tsconfig.json ./apps/gateway/
COPY proto ./proto

RUN npm install -g pnpm
RUN pnpm install --shamefully-hoist

COPY apps/gateway ./apps/gateway

WORKDIR /app/apps/gateway

CMD ["pnpm", "start"]