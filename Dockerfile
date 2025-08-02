FROM node:20.12.2

WORKDIR /app

RUN corepack enable pnpm && corepack install -g pnpm@9.12.3

COPY . .
RUN pnpm install --ignore-scripts --frozen-lockfile

ARG NODE_ENV=production

RUN pnpm b prepare
RUN pnpm b build
RUN pnpm w build


FROM node:20.12.2-alpine

COPY --from=0 /app/package.json /app/package.json
COPY --from=0 /app/pnpm-lock.yaml /app/pnpm-lock.yaml
COPY --from=0 /app/pnpm-workspace.yaml /app/pnpm-workspace.yaml

COPY --from=0 /app/webapp/package.json /app/webapp/package.json
COPY --from=0 /app/backend/package.json /app/backend/package.json
COPY --from=0 /app/shared/package.json /app/shared/package.json

COPY --from=0 /app/webapp/dist /app/webapp/dist
COPY --from=0 /app/backend/dist /app/backend/dist
COPY --from=0 /app/backend/src/prisma /app/backend/src/prisma

WORKDIR /app

RUN corepack enable pnpm && corepack install -g pnpm@9.12.3

RUN pnpm install --ignore-scripts --frozen-lockfile --prod

RUN pnpm b pgc

CMD pnpm b pmp && pnpm b start