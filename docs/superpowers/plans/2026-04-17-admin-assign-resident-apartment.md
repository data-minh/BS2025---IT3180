# Admin Assign Resident Apartment Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Let an admin assign apartments to a self-registered resident from the existing Residents edit modal.

**Architecture:** Keep the existing `/api/admin/users/edit/{id}` contract. Move edit-time apartment synchronization into `UserService.updateUser(...)` so the controller does not sync the same resident multiple times. Show `apartmentNumbers` in the Residents table.

**Tech Stack:** Spring Boot 3, JUnit 5, Mockito, React 18, Chakra UI, TanStack Table.

---

### Task 1: Backend Service Test

**Files:**
- Create: `Backend/src/test/java/com/example/demo/service/UserServiceTest.java`

- [ ] **Step 1: Write the failing test**

Create a Mockito test for `UserService.updateUser(...)`:

```java
package com.example.demo.service;

import com.example.demo.dto.ResidentDTO;
import com.example.demo.entity.Resident;
import com.example.demo.entity.User;
import com.example.demo.enums.ResidentStatus;
import com.example.demo.repository.ResidentRepository;
import com.example.demo.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.HashSet;
import java.util.Optional;
import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {
    @Mock
    private UserRepository userRepository;

    @Mock
    private ResidentRepository residentRepository;

    @Mock
    private ApartmentService apartmentService;

    @InjectMocks
    private UserService userService;

    @Test
    void updateUserAssignsApartmentsThroughDeltaSync() {
        User user = new User();
        user.setId(10L);
        user.setResidentId(20L);
        user.setRole("USER");

        Resident resident = new Resident();
        resident.setId(20L);
        resident.setFullName("Old Name");
        resident.setAge(18L);
        resident.setPhone("000");
        resident.setStatus(ResidentStatus.TAMTRU);
        resident.setApartmentNumbers(new HashSet<>());

        ResidentDTO dto = new ResidentDTO();
        dto.setFullName("New Name");
        dto.setAge(30L);
        dto.setPhone("0123456789");
        dto.setRole("USER");
        dto.setStatus(ResidentStatus.THUONGTRU);
        dto.setApartmentNumbers(Set.of("A101"));

        when(userRepository.findById(10L)).thenReturn(Optional.of(user));
        when(residentRepository.findById(20L)).thenReturn(Optional.of(resident));

        boolean updated = userService.updateUser(10L, dto);

        assertThat(updated).isTrue();
        verify(apartmentService).updateResident(resident, dto);
        verify(apartmentService, never()).deleteResident(resident);

        ArgumentCaptor<Resident> residentCaptor = ArgumentCaptor.forClass(Resident.class);
        verify(residentRepository).save(residentCaptor.capture());
        Resident savedResident = residentCaptor.getValue();
        assertThat(savedResident.getFullName()).isEqualTo("New Name");
        assertThat(savedResident.getAge()).isEqualTo(30L);
        assertThat(savedResident.getPhone()).isEqualTo("0123456789");
        assertThat(savedResident.getStatus()).isEqualTo(ResidentStatus.THUONGTRU);
        assertThat(savedResident.getApartmentNumbers()).containsExactly("A101");

        ArgumentCaptor<User> userCaptor = ArgumentCaptor.forClass(User.class);
        verify(userRepository).save(userCaptor.capture());
        assertThat(userCaptor.getValue().getRole()).isEqualTo("USER");
    }
}
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd Backend; .\mvnw.cmd test -Dtest=UserServiceTest`

Expected: FAIL because current `UserService.updateUser(...)` calls `deleteResident(resident)` and does not update the resident profile fields.

### Task 2: Backend Implementation

**Files:**
- Modify: `Backend/src/main/java/com/example/demo/service/UserService.java`
- Modify: `Backend/src/main/java/com/example/demo/controller/AdminListUserController.java`

- [ ] **Step 1: Update `UserService.updateUser(...)`**

Replace the method body with logic that fetches user/resident, calls `apartmentService.updateResident(resident, dto)`, then saves updated user and resident fields.

- [ ] **Step 2: Simplify `AdminListUserController.editUser(...)`**

Remove the direct controller calls to `apartmentService.updateResident(...)` and `residentService.updateResident(...)`; the controller should only validate the user exists and call `userService.updateUser(id, dto)`.

- [ ] **Step 3: Run test to verify it passes**

Run: `cd Backend; .\mvnw.cmd test -Dtest=UserServiceTest`

Expected: PASS.

### Task 3: Frontend Residents Table

**Files:**
- Modify: `FrontEnd/src/views/admin/user/ColumnsData.js`
- Modify: `FrontEnd/src/views/admin/user/UserTable.js`
- Modify: `FrontEnd/src/views/admin/user/UserModal.js`

- [ ] **Step 1: Add an apartments column**

Add `{ Header: "Apartments", accessor: "apartmentNumbers" }` to `columnsDataColumns`.

- [ ] **Step 2: Render apartment arrays cleanly**

In `generateColumns(...)`, format `apartmentNumbers` arrays with `join(', ')` and show `Unassigned` for empty values.

- [ ] **Step 3: Improve edit modal hint**

Change the apartment input label/placeholder to make comma-separated apartment numbers clear.

### Task 4: Verification

- [ ] **Step 1: Run backend targeted test**

Run: `cd Backend; .\mvnw.cmd test -Dtest=UserServiceTest`

Expected: PASS.

- [ ] **Step 2: Static check frontend changes**

Run: `rg -n "Apartments|apartmentNumbers|Apartment Numbers" FrontEnd/src/views/admin/user`

Expected: output includes the new Residents table column, formatter, and modal placeholder.
