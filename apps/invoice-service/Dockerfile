FROM node:18-alpine

RUN apk add --no-cache python3 make g++

WORKDIR /app

COPY package*.json ./
COPY pnpm-workspace.yaml ./
COPY tsconfig.json ./
COPY apps/invoice-service/package.json ./apps/invoice-service/
COPY apps/invoice-service/tsconfig.json ./apps/invoice-service/
COPY proto ./proto

RUN npm install -g pnpm
RUN pnpm install --shamefully-hoist

COPY apps/invoice-service ./apps/invoice-service

WORKDIR /app/apps/invoice-service

CMD ["pnpm", "start"]