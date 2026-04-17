# Docker Compose Packaging Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Đóng gói toàn bộ project `cnpm-template` vào một Docker Compose stack duy nhất để `docker compose up -d` khởi động được MySQL, backend Spring Boot và frontend React.

**Architecture:** Root project sẽ có một `docker-compose.yml` điều phối ba service `mysql`, `backend`, `frontend`. Backend đọc cấu hình DB và mail từ environment thay vì hard-code, còn frontend được build production và phục vụ bởi Nginx với API base URL được inject lúc build.

**Tech Stack:** Docker Compose, MySQL 8, Spring Boot 3 / Java 17 / Maven, React 18 / CRA, Nginx Alpine

---

### Task 1: Add Root Docker Compose Stack

**Files:**
- Create: `docker-compose.yml`
- Create: `.env.example`
- Modify: `README.md`

- [ ] **Step 1: Write the failing validation target**

Expected root compose file shape:

```yaml
services:
  mysql:
    image: mysql:8.0
  backend:
    build:
      context: ./Backend
  frontend:
    build:
      context: ./FrontEnd
```

This step fails today because `docker-compose.yml` does not exist at the project root.

- [ ] **Step 2: Create root compose file**

```yaml
services:
  mysql:
    image: mysql:8.0
    container_name: cnpm-mysql
    restart: unless-stopped
    environment:
      MYSQL_ROOT_PASSWORD: ${MYSQL_ROOT_PASSWORD:-1}
      MYSQL_DATABASE: ${MYSQL_DATABASE:-bluemoon_db}
    ports:
      - "${MYSQL_PORT:-3306}:3306"
    volumes:
      - mysql_data:/var/lib/mysql
    healthcheck:
      test: ["CMD", "mysqladmin", "ping", "-h", "127.0.0.1", "-p${MYSQL_ROOT_PASSWORD:-1}"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 20s

  backend:
    build:
      context: ./Backend
    container_name: cnpm-backend
    restart: unless-stopped
    depends_on:
      mysql:
        condition: service_healthy
    environment:
      SPRING_DATASOURCE_HOST: mysql
      SPRING_DATASOURCE_PORT: 3306
      SPRING_DATASOURCE_DB: ${MYSQL_DATABASE:-bluemoon_db}
      SPRING_DATASOURCE_USERNAME: root
      SPRING_DATASOURCE_PASSWORD: ${MYSQL_ROOT_PASSWORD:-1}
      SPRING_MAIL_USERNAME: ${SPRING_MAIL_USERNAME:-changeme@example.com}
      SPRING_MAIL_PASSWORD: ${SPRING_MAIL_PASSWORD:-change-me}
    ports:
      - "${BACKEND_PORT:-9090}:9090"

  frontend:
    build:
      context: ./FrontEnd
      args:
        REACT_APP_API_BASE_URL: ${REACT_APP_API_BASE_URL:-http://localhost:9090}
    container_name: cnpm-frontend
    restart: unless-stopped
    depends_on:
      - backend
    ports:
      - "${FRONTEND_PORT:-3000}:80"

volumes:
  mysql_data:
```

- [ ] **Step 3: Create environment template**

```dotenv
MYSQL_ROOT_PASSWORD=1
MYSQL_DATABASE=bluemoon_db
MYSQL_PORT=3306
BACKEND_PORT=9090
FRONTEND_PORT=3000
SPRING_MAIL_USERNAME=changeme@example.com
SPRING_MAIL_PASSWORD=change-me
REACT_APP_API_BASE_URL=http://localhost:9090
```

- [ ] **Step 4: Update README quick-start**

```md
## Chạy toàn bộ bằng Docker Compose

1. Copy `.env.example` thành `.env` nếu muốn đổi cổng hoặc cấu hình.
2. Chạy:

```bash
docker compose up -d --build
```

3. Truy cập:
- Frontend: `http://localhost:3000`
- Backend: `http://localhost:9090`
- MySQL: `localhost:3306`
```

- [ ] **Step 5: Run compose config to verify file syntax**

Run: `docker compose config`
Expected: YAML hợp lệ, hiển thị compose config đã resolve biến môi trường mặc định.

- [ ] **Step 6: Commit**

```bash
git add docker-compose.yml .env.example README.md
git commit -m "feat: add root docker compose stack"
```

### Task 2: Make Backend Container-Friendly

**Files:**
- Modify: `Backend/src/main/resources/application.properties`
- Modify: `Backend/Dockerfile`

- [ ] **Step 1: Write the failing configuration target**

Current failing configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/bluemoon_db?sslmode=require
spring.datasource.username=root
spring.datasource.password=1
spring.mail.username=<email>
spring.mail.password=<password>
```

This fails in Docker because `localhost` inside backend container is not the MySQL container.

- [ ] **Step 2: Replace hard-coded datasource and mail config with environment-backed properties**

```properties
spring.datasource.url=jdbc:mysql://${SPRING_DATASOURCE_HOST:mysql}:${SPRING_DATASOURCE_PORT:3306}/${SPRING_DATASOURCE_DB:bluemoon_db}?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=${SPRING_DATASOURCE_USERNAME:root}
spring.datasource.password=${SPRING_DATASOURCE_PASSWORD:1}

spring.mail.username=${SPRING_MAIL_USERNAME:changeme@example.com}
spring.mail.password=${SPRING_MAIL_PASSWORD:change-me}
```

- [ ] **Step 3: Keep the rest of Spring configuration intact**

Preserve these lines unchanged:

```properties
server.port=9090
spring.jpa.hibernate.ddl-auto=update
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
```

- [ ] **Step 4: Harden backend Dockerfile for repeatable builds**

```dockerfile
FROM maven:3.9.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
COPY .mvn .mvn
COPY mvnw .
COPY src src
RUN chmod +x mvnw && ./mvnw clean package -DskipTests

FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 9090
ENTRYPOINT ["java", "-jar", "app.jar"]
```

- [ ] **Step 5: Run backend image build to verify packaging**

Run: `docker build -t cnpm-backend-test ./Backend`
Expected: image build thành công và tạo được jar trong build stage.

- [ ] **Step 6: Commit**

```bash
git add Backend/src/main/resources/application.properties Backend/Dockerfile
git commit -m "feat: make backend configurable in docker"
```

### Task 3: Containerize Frontend for Production

**Files:**
- Create: `FrontEnd/Dockerfile`
- Create: `FrontEnd/nginx.conf`

- [ ] **Step 1: Write the failing packaging target**

Expected frontend container design:

```dockerfile
FROM node:18 AS build
ARG REACT_APP_API_BASE_URL
RUN npm install
RUN npm run build

FROM nginx:alpine
COPY build /usr/share/nginx/html
```

This fails today because frontend has no Dockerfile or web server config.

- [ ] **Step 2: Add multi-stage frontend Dockerfile**

```dockerfile
FROM node:18-alpine AS build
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
```

- [ ] **Step 3: Add SPA-friendly Nginx config**

```nginx
server {
  listen 80;
  server_name _;
  root /usr/share/nginx/html;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }
}
```

- [ ] **Step 4: Run frontend image build**

Run: `docker build -t cnpm-frontend-test --build-arg REACT_APP_API_BASE_URL=http://localhost:9090 ./FrontEnd`
Expected: frontend build thành công và sinh static bundle.

- [ ] **Step 5: Commit**

```bash
git add FrontEnd/Dockerfile FrontEnd/nginx.conf
git commit -m "feat: add frontend production container"
```

### Task 4: Verify End-to-End Stack

**Files:**
- Modify: `README.md`
- Optional cleanup note: `mysql/docker-compose.yml`

- [ ] **Step 1: Start the full stack**

Run: `docker compose up -d --build`
Expected: ba service `mysql`, `backend`, `frontend` đều được tạo và chạy.

- [ ] **Step 2: Verify service status**

Run: `docker compose ps`
Expected: cả ba service ở trạng thái `running` hoặc `healthy`.

- [ ] **Step 3: Verify application endpoints**

Run:

```bash
curl http://localhost:3000
curl http://localhost:9090
```

Expected:
- frontend trả về HTML
- backend trả về response hợp lệ hoặc ít nhất là kết nối được cổng ứng dụng

- [ ] **Step 4: Document operational caveats**

README must state:

```md
- Mail placeholders must be replaced in `.env` if OTP email features are needed.
- The legacy `mysql/docker-compose.yml` is retained only for backward reference and should not be used for the main startup flow.
```

- [ ] **Step 5: Commit**

```bash
git add README.md
git commit -m "docs: document docker compose workflow"
```
