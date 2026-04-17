# MP Group Residence Portal

Hệ thống quản lý chung cư gồm:

- `FrontEnd`: React 18 + Chakra UI
- `Backend`: Spring Boot + Maven + Java 17
- `Database`: MySQL 8

Repo hiện hỗ trợ hai cách chạy chính bằng Docker Compose:

- `docker-compose.yml`: stack đầy đủ để chạy app
- `docker-compose.dev.yml`: overlay cho chế độ dev, mount source vào container để sửa code và reload nhanh

## Yêu cầu

- Docker Desktop
- Docker Compose v2

Không cần cài Node, Maven, hay MySQL trên máy nếu bạn chạy hoàn toàn bằng container.

## Biến môi trường

Tạo file `.env` ở thư mục gốc repo. Nếu checkout của bạn đã có `.env.example`, có thể copy từ đó trước rồi chỉnh lại.

Các biến hiện dùng:

```env
MYSQL_ROOT_PASSWORD=1
MYSQL_DATABASE=bluemoon_db
MYSQL_PORT=3306
BACKEND_PORT=9090
FRONTEND_PORT=3000
SPRING_MAIL_USERNAME=changeme@example.com
SPRING_MAIL_PASSWORD=change-me
REACT_APP_API_BASE_URL=http://localhost:9090
SERVER_SERVLET_SESSION_COOKIE_SECURE=false
SERVER_SERVLET_SESSION_COOKIE_SAME_SITE=Lax
```

Lưu ý:

- `MYSQL_DATABASE` mặc định đang là `bluemoon_db`
- Nếu dùng Gmail để gửi OTP, `SPRING_MAIL_PASSWORD` nên là app password, không phải mật khẩu đăng nhập thường
- Ở môi trường local, `REACT_APP_API_BASE_URL` nên giữ là `http://localhost:9090`

## Cách chạy

### 1. Chạy toàn bộ hệ thống

Từ thư mục gốc repo:

```bash
docker compose up --build
```

Stack này sẽ chạy:

- MySQL tại `localhost:3306`
- Backend tại `localhost:9090`
- Frontend tại `localhost:3000`

Sau khi các container lên xong, mở:

```text
http://localhost:3000
```

### 2. Chạy chế độ dev với source mount vào container

Nếu bạn muốn sửa code và để frontend/backend chạy trong container dev:

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```

Ý nghĩa:

- MySQL vẫn lấy từ `docker-compose.yml`
- Backend dùng `Backend/Dockerfile.dev` và `Backend/dev-run.sh`
- Frontend dùng `FrontEnd/Dockerfile.dev`
- Source code được mount vào container để dev trực tiếp

### 3. Chạy nền

```bash
docker compose up -d --build
```

Hoặc với overlay dev:

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d --build
```

## Cách dừng

```bash
docker compose down
```

Nếu bạn dùng overlay dev:

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml down
```

Muốn xoá luôn volume MySQL:

```bash
docker compose down -v
```

## Kiểm tra trạng thái

Xem container đang chạy:

```bash
docker compose ps
```

Xem log toàn bộ:

```bash
docker compose logs -f
```

Xem log riêng backend:

```bash
docker compose logs -f backend
```

Xem log riêng frontend:

```bash
docker compose logs -f frontend
```

Xem log riêng MySQL:

```bash
docker compose logs -f mysql
```

## Truy cập database

Nếu cần vào MySQL container:

```bash
docker compose exec mysql mysql -uroot -p
```

Sau đó nhập mật khẩu theo `MYSQL_ROOT_PASSWORD`.

## Gợi ý luồng làm việc

### Dev hằng ngày

```bash
docker compose -f docker-compose.yml -f docker-compose.dev.yml up --build
```

Sau đó:

- sửa frontend trong `FrontEnd/src`
- sửa backend trong `Backend/src`
- theo dõi log bằng `docker compose logs -f backend frontend`

### Reset sạch khi container lỗi môi trường

```bash
docker compose down -v
docker compose up --build
```

## Cấu trúc chính

```text
Backend/                  Spring Boot API
FrontEnd/                 React + Chakra UI app
docker-compose.yml        Stack chính
docker-compose.dev.yml    Overlay cho development
```

## Ghi chú hiện tại

- Frontend đang được rebrand dần sang `MP Group Residence Portal`
- Phase 1 tập trung vào UI redesign và brand system
- Payment backend nâng cao chưa nằm trong phạm vi Phase 1

