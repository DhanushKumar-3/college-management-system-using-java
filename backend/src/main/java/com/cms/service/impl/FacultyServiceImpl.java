package com.cms.service.impl;

import com.cms.dto.FacultyRequest;
import com.cms.dto.FacultyResponse;
import com.cms.entity.*;
import com.cms.exception.BadRequestException;
import com.cms.exception.DuplicateResourceException;
import com.cms.exception.ResourceNotFoundException;
import com.cms.repository.*;
import com.cms.service.FacultyService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class FacultyServiceImpl implements FacultyService {

    private final FacultyRepository facultyRepository;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final DepartmentRepository departmentRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public FacultyResponse create(FacultyRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new DuplicateResourceException("Username already exists: " + request.getUsername());
        }

        Department department = departmentRepository.findById(request.getDepartmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + request.getDepartmentId()));

        Role facultyRole = roleRepository.findByName(RoleName.FACULTY)
                .orElseThrow(() -> new BadRequestException("FACULTY role not configured"));

        User user = User.builder()
                .username(request.getUsername())
                .password(passwordEncoder.encode(request.getPassword()))
                .email(request.getEmail())
                .role(facultyRole)
                .enabled(true)
                .build();
        user = userRepository.save(user);

        Faculty faculty = Faculty.builder()
                .user(user)
                .name(request.getName())
                .designation(request.getDesignation())
                .department(department)
                .phone(request.getPhone())
                .joiningDate(request.getJoiningDate())
                .build();

        return toResponse(facultyRepository.save(faculty));
    }

    @Override
    public FacultyResponse update(Long id, FacultyRequest request) {
        Faculty faculty = findEntity(id);

        Department department = departmentRepository.findById(request.getDepartmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + request.getDepartmentId()));

        faculty.setName(request.getName());
        faculty.setDesignation(request.getDesignation());
        faculty.setDepartment(department);
        faculty.setPhone(request.getPhone());
        faculty.setJoiningDate(request.getJoiningDate());

        if (request.getEmail() != null && faculty.getUser() != null) {
            faculty.getUser().setEmail(request.getEmail());
            userRepository.save(faculty.getUser());
        }

        return toResponse(facultyRepository.save(faculty));
    }

    @Override
    public void delete(Long id) {
        Faculty faculty = findEntity(id);
        facultyRepository.delete(faculty);
        if (faculty.getUser() != null) {
            userRepository.delete(faculty.getUser());
        }
    }

    @Override
    @Transactional(readOnly = true)
    public FacultyResponse getById(Long id) {
        return toResponse(findEntity(id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<FacultyResponse> getAll() {
        return facultyRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<FacultyResponse> getByDepartment(Long departmentId) {
        return facultyRepository.findByDepartmentId(departmentId).stream().map(this::toResponse).toList();
    }

    private Faculty findEntity(Long id) {
        return facultyRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Faculty not found with id: " + id));
    }

    private FacultyResponse toResponse(Faculty f) {
        return FacultyResponse.builder()
                .id(f.getId())
                .username(f.getUser() != null ? f.getUser().getUsername() : null)
                .email(f.getUser() != null ? f.getUser().getEmail() : null)
                .name(f.getName())
                .designation(f.getDesignation())
                .departmentId(f.getDepartment() != null ? f.getDepartment().getId() : null)
                .departmentName(f.getDepartment() != null ? f.getDepartment().getName() : null)
                .phone(f.getPhone())
                .joiningDate(f.getJoiningDate())
                .build();
    }
}
