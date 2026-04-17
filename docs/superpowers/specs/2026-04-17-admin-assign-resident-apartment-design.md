# Admin Assign Resident Apartment Design

**Goal:** Cho phep admin gan can ho cho resident/user da tu dang ky tai khoan, dam bao du lieu `Resident.apartmentNumbers` va `Apartment.residentIds` duoc dong bo dung.

**Chosen approach:** Dung luong Edit Resident hien co trong trang admin Residents. Admin mo modal edit user/resident, nhap danh sach apartment numbers, backend cap nhat resident va dong bo apartment bang logic da co trong `ApartmentService`.

## Current State

- User tu dang ky qua auth flow tao `User` va `Resident`, nhung khong gan can ho.
- User duoc admin tao moi co the co `apartmentNumbers`; backend co goi `ApartmentService.updateResident(resident)` de them resident vao apartment.
- Trang admin Residents da co modal edit va input `Apartment Numbers`, nhung backend edit hien tai dang goi sync nhieu lan:
  - `AdminListUserController.editUser(...)` goi truc tiep `apartmentService.updateResident(resident, dto)`.
  - Sau do lai goi `userService.updateUser(...)`.
  - `userService.updateUser(...)` lai xoa/toan bo apartment cua resident roi them lai.
- Cach goi lap nhu tren co the tao bill mac dinh trung hoac lam trang thai apartment bi cap nhat thua.
- Bang Residents chua hien thi cot apartments, nen admin kho nhin user nao chua duoc gan can ho.

## Functional Requirements

- Admin co the edit mot user/resident tu dang ky va gan mot hoac nhieu can ho bang danh sach apartment numbers.
- Khi gan can ho:
  - `Resident.apartmentNumbers` luu danh sach moi.
  - Moi `Apartment` tuong ung co them resident id vao `residentIds`.
  - Neu apartment dang `VACANT` va resident la nguoi dau tien, giu hanh vi hien co: chuyen sang `RENT` va tao cac bill mac dinh.
- Khi admin bo mot can ho khoi resident:
  - Resident id duoc xoa khoi `Apartment.residentIds`.
  - Neu apartment khong con resident nao va dang `RENT`, chuyen ve `VACANT` theo logic hien co.
- Trang Residents hien thi apartments de admin thay user nao chua duoc gan can ho.

## Backend Design

- `AdminListUserController.editUser(...)` chi uy quyen cho `UserService.updateUser(id, dto)`.
- `UserService.updateUser(...)` la noi duy nhat trong luong edit user/resident thuc hien:
  - lay `User` va `Resident`;
  - cap nhat role cua user;
  - goi `apartmentService.updateResident(resident, dto)` de dong bo delta giua apartment cu va moi;
  - cap nhat thong tin resident tu `ResidentDTO`;
  - save `User` va `Resident`.
- Khong them endpoint moi neu khong can thiet; giu API `/api/admin/users/edit/{id}` de frontend khong phai doi contract lon.

## Frontend Design

- Giu modal `UserModal` hien co va input `Apartment Numbers`.
- Them cot `APARTMENTS` trong bang Residents, hien thi danh sach apartment numbers dang gan.
- Khi user tu dang ky chua co can ho, cot nay de trong; admin dung Edit de nhap can ho.

## Validation And Error Handling

- Frontend tiep tuc yeu cau admin nhap apartment numbers khi submit edit/create.
- Backend giu hanh vi hien co cua `ApartmentService`: chi sync apartment numbers co ton tai trong database; can ho khong ton tai se khong duoc them vao `Apartment.residentIds`.
- Khong thay doi luong tu dang ky cua resident trong scope nay.

## Testing

- Them test cho `UserService.updateUser(...)`:
  - user co resident tu dang ky voi apartment rong;
  - admin submit DTO co apartment numbers moi;
  - service goi `apartmentService.updateResident(resident, dto)` mot lan;
  - resident duoc save voi apartment numbers moi.
- Chay test backend lien quan sau khi sua.

## Out Of Scope

- Khong them wizard rieng "Assign Apartment".
- Khong cho resident tu chon can ho khi dang ky.
- Khong them migrate database.
- Khong sua toan bo validation DTO khac ngoai pham vi gan can ho.
