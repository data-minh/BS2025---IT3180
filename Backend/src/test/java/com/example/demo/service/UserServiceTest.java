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
import static org.mockito.Mockito.doAnswer;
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

    @Test
    void updateUserSupportsSelfRegisteredResidentWithoutApartments() {
        User user = new User();
        user.setId(11L);
        user.setResidentId(21L);
        user.setRole("USER");

        Resident resident = new Resident();
        resident.setId(21L);
        resident.setFullName("Self Registered");
        resident.setAge(25L);
        resident.setPhone("111");
        resident.setStatus(ResidentStatus.TAMTRU);
        resident.setApartmentNumbers(null);

        ResidentDTO dto = new ResidentDTO();
        dto.setFullName("Self Registered");
        dto.setAge(25L);
        dto.setPhone("111");
        dto.setRole("USER");
        dto.setStatus(ResidentStatus.THUONGTRU);
        dto.setApartmentNumbers(Set.of("A102"));

        when(userRepository.findById(11L)).thenReturn(Optional.of(user));
        when(residentRepository.findById(21L)).thenReturn(Optional.of(resident));
        doAnswer(invocation -> {
            Resident syncedResident = invocation.getArgument(0);
            syncedResident.getApartmentNumbers().add("A102");
            return null;
        }).when(apartmentService).updateResident(resident, dto);

        boolean updated = userService.updateUser(11L, dto);

        assertThat(updated).isTrue();
        verify(apartmentService).updateResident(resident, dto);

        ArgumentCaptor<Resident> residentCaptor = ArgumentCaptor.forClass(Resident.class);
        verify(residentRepository).save(residentCaptor.capture());
        assertThat(residentCaptor.getValue().getApartmentNumbers()).containsExactly("A102");
    }
}
