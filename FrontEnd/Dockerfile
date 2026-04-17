FROM node:18-bullseye-slim AS build

WORKDIR /app

COPY package*.json ./

ARG REACT_APP_API_BASE_URL=http://localhost:9090
ENV REACT_APP_API_BASE_URL=$REACT_APP_API_BASE_URL

RUN npm install

COPY . .

RUN npm run build

FROM nginx:1.27-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/build /usr/share/nginx/html

EXPOSE 80
