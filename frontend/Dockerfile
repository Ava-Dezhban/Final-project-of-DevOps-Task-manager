FROM registry.modinoai.ir/node:18-alpine AS builder

WORKDIR /app

ARG NPM_MIRROR
RUN npm config set registry ${NPM_MIRROR}

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM registry.modinoai.ir/nginx:alpine

LABEL maintainer="Fateme Khodayari"
LABEL app="frontend"
LABEL description="React frontend for the Task Manager application"

COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=10s --timeout=1s --retries=5 \
  CMD wget -q --spider http://127.0.0.1/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
