FROM node:18-alpine

RUN apk add --no-cache python3 make g++

WORKDIR /app

COPY package*.json ./
COPY pnpm-workspace.yaml ./
COPY tsconfig.json ./
COPY apps/user-service/package.json ./apps/user-service/
COPY apps/user-service/tsconfig.json ./apps/user-service/
COPY proto ./proto

RUN npm install -g pnpm
RUN pnpm install --shamefully-hoist

RUN cd /app/node_modules/.pnpm/bcrypt@5.1.1/node_modules/bcrypt && npm rebuild bcrypt --build-from-source

COPY apps/user-service ./apps/user-service

WORKDIR /app/apps/user-service

CMD ["pnpm", "start"]