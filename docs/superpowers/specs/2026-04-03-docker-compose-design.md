# Docker Compose Packaging Design

**Goal:** Đóng gói toàn bộ project `cnpm-template` vào một `docker-compose.yml` duy nhất để chỉ cần chạy `docker compose up -d` là khởi động được MySQL, backend Spring Boot và frontend React.

**Scope:** Thiết kế này bao phủ cấu hình container, biến môi trường, networking nội bộ giữa các service, persistence cho database, và cập nhật tài liệu khởi chạy. Không bao gồm tối ưu CI/CD, reverse proxy TLS, hoặc secret manager.

## Current State

- MySQL hiện có compose riêng tại `mysql/docker-compose.yml`.
- Backend đã có `Backend/Dockerfile`, nhưng `application.properties` đang hard-code datasource tới `localhost:3306`.
- Frontend đang chạy bằng `npm start` theo README, nhưng mã nguồn đã hỗ trợ `REACT_APP_API_BASE_URL`.
- Người dùng muốn stack có thể khởi động bằng một lệnh từ root project.

## Chosen Approach

Sử dụng một `docker-compose.yml` ở root project với ba service:

- `mysql`: chạy image MySQL chính thức, mount volume dữ liệu và tự tạo database `bluemoon_db`.
- `backend`: build multi-stage từ thư mục `Backend`, đọc datasource và mail config từ biến môi trường.
- `frontend`: build production từ thư mục `FrontEnd`, sau đó phục vụ static build bằng `nginx`.

Đây là phương án được chọn thay vì chạy React dev server trong container vì:

- khởi động ổn định hơn trong chế độ nền `-d`
- ít phụ thuộc môi trường phát triển hơn
- phù hợp hơn với mục tiêu “chỉ cần compose up là dùng được”

## Service Design

### MySQL

- Dùng image `mysql:8.0`.
- Publish cổng mặc định ra host để vẫn có thể kết nối bằng Workbench nếu cần.
- Dùng named volume để dữ liệu không mất khi recreate container.
- Cấu hình `MYSQL_DATABASE=bluemoon_db` để không cần tạo DB thủ công.
- Dùng healthcheck để backend chỉ khởi động sau khi MySQL sẵn sàng nhận kết nối.

### Backend

- Tái sử dụng `Backend/Dockerfile`, nhưng nên chuẩn hóa để build artifact rồi chạy bằng JRE image nhẹ.
- Không hard-code cấu hình DB trong file properties; thay bằng placeholders với fallback hợp lý:
  - host mặc định: `mysql`
  - port mặc định: `3306`
  - db mặc định: `bluemoon_db`
  - username mặc định: `root`
  - password mặc định: `1`
- Mail config cũng đọc từ environment với placeholder để backend vẫn khởi động được nếu người dùng chưa thiết lập mail thật.
- Expose backend qua cổng host `9090`.

### Frontend

- Tạo `FrontEnd/Dockerfile` multi-stage:
  - stage 1 dùng Node để cài dependency và build React app
  - stage 2 dùng `nginx:alpine` để serve static files
- Truyền `REACT_APP_API_BASE_URL=http://localhost:9090` tại build time để frontend từ máy người dùng gọi được backend đang publish ra host.
- Expose frontend qua cổng host `3000`.
- Thêm `nginx.conf` tối thiểu để hỗ trợ SPA fallback về `index.html`.

## Configuration Model

- Thêm file `.env.example` ở root project.
- Người dùng có thể copy thành `.env` rồi chỉnh nếu cần, nhưng nếu chưa chỉnh thì stack vẫn lên với placeholder mặc định.
- Các biến cần có:
  - `MYSQL_ROOT_PASSWORD`
  - `MYSQL_DATABASE`
  - `MYSQL_PORT`
  - `BACKEND_PORT`
  - `FRONTEND_PORT`
  - `SPRING_MAIL_USERNAME`
  - `SPRING_MAIL_PASSWORD`
  - `REACT_APP_API_BASE_URL`

## File Changes

- Tạo `docker-compose.yml` tại root project.
- Tạo `.env.example` tại root project.
- Tạo `FrontEnd/Dockerfile`.
- Tạo `FrontEnd/nginx.conf`.
- Cập nhật `Backend/src/main/resources/application.properties` để ưu tiên biến môi trường.
- Có thể chỉnh `Backend/Dockerfile` nếu cần ổn định hơn cho build Maven.
- Cập nhật `README.md` ở root để chỉ còn một quy trình khởi động chính.

## Networking and Runtime Behavior

- Trong Docker network nội bộ:
  - backend kết nối DB qua hostname `mysql`
- Từ trình duyệt trên máy người dùng:
  - frontend truy cập tại `http://localhost:3000`
  - frontend gọi backend qua `http://localhost:9090`
- Vì frontend là static bundle, `REACT_APP_API_BASE_URL` phải được đóng vào build; đây là chấp nhận được cho mục tiêu local stack đơn giản.

## Error Handling and Operational Notes

- Nếu mail chưa cấu hình thật, các luồng gửi mail có thể thất bại lúc runtime, nhưng stack vẫn phải khởi động thành công.
- Nếu cổng `3000`, `9090`, hoặc `3306` đang bị chiếm, người dùng đổi trong `.env`.
- Nếu MySQL mất thời gian khởi động, `depends_on` kết hợp healthcheck sẽ giảm lỗi connect sớm từ backend.

## Testing Strategy

- Chạy `docker compose config` để validate syntax.
- Chạy `docker compose up --build` để xác nhận cả ba image build thành công.
- Kiểm tra:
  - `docker compose ps`
  - truy cập frontend qua `http://localhost:3000`
  - backend trả phản hồi trên `http://localhost:9090`
  - backend log kết nối được MySQL và tự tạo schema

## Out of Scope

- HTTPS, domain thật, reverse proxy production-grade.
- Secret management nâng cao.
- Redis container hóa, vì hiện tại cấu hình Redis đang bị comment out.
