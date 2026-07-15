package com.cms.service.impl;

import com.cms.dto.StudentRequest;
import com.cms.dto.StudentResponse;
import com.cms.entity.*;
import com.cms.exception.BadRequestException;
import com.cms.exception.DuplicateResourceException;
import com.cms.exception.ResourceNotFoundException;
import com.cms.repository.*;
import com.cms.service.StudentService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final DepartmentRepository departmentRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public StudentResponse create(StudentRequest request) {
        if (studentRepository.existsByRollNumber(request.getRollNumber())) {
            throw new DuplicateResourceException("Roll number already exists: " + request.getRollNumber());
        }
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new DuplicateResourceException("Username already exists: " + request.getUsername());
        }

        Department department = departmentRepository.findById(request.getDepartmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + request.getDepartmentId()));

        Role studentRole = roleRepository.findByName(RoleName.STUDENT)
                .orElseThrow(() -> new BadRequestException("STUDENT role not configured"));

        User user = User.builder()
                .username(request.getUsername())
                .password(passwordEncoder.encode(request.getPassword()))
                .email(request.getEmail())
                .role(studentRole)
                .enabled(true)
                .build();
        user = userRepository.save(user);

        Student student = Student.builder()
                .user(user)
                .rollNumber(request.getRollNumber())
                .name(request.getName())
                .dateOfBirth(request.getDateOfBirth())
                .gender(request.getGender())
                .address(request.getAddress())
                .phone(request.getPhone())
                .department(department)
                .admissionYear(request.getAdmissionYear())
                .currentSemester(request.getCurrentSemester())
                .photoUrl(request.getPhotoUrl())
                .build();

        return toResponse(studentRepository.save(student));
    }

    @Override
    public StudentResponse update(Long id, StudentRequest request) {
        Student student = findEntity(id);

        Department department = departmentRepository.findById(request.getDepartmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + request.getDepartmentId()));

        student.setName(request.getName());
        student.setDateOfBirth(request.getDateOfBirth());
        student.setGender(request.getGender());
        student.setAddress(request.getAddress());
        student.setPhone(request.getPhone());
        student.setDepartment(department);
        student.setAdmissionYear(request.getAdmissionYear());
        student.setCurrentSemester(request.getCurrentSemester());
        if (request.getPhotoUrl() != null) {
            student.setPhotoUrl(request.getPhotoUrl());
        }

        if (request.getEmail() != null && student.getUser() != null) {
            student.getUser().setEmail(request.getEmail());
            userRepository.save(student.getUser());
        }

        return toResponse(studentRepository.save(student));
    }

    @Override
    public void delete(Long id) {
        Student student = findEntity(id);
        studentRepository.delete(student);
        if (student.getUser() != null) {
            userRepository.delete(student.getUser());
        }
    }

    @Override
    @Transactional(readOnly = true)
    public StudentResponse getById(Long id) {
        return toResponse(findEntity(id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<StudentResponse> getAll() {
        return studentRepository.findAll().stream().map(this::toResponse).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<StudentResponse> search(String name, Long departmentId, Integer semester) {
        return studentRepository.search(name, departmentId, semester).stream().map(this::toResponse).toList();
    }

    private Student findEntity(Long id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
    }

    private StudentResponse toResponse(Student s) {
        return StudentResponse.builder()
                .id(s.getId())
                .username(s.getUser() != null ? s.getUser().getUsername() : null)
                .email(s.getUser() != null ? s.getUser().getEmail() : null)
                .rollNumber(s.getRollNumber())
                .name(s.getName())
                .dateOfBirth(s.getDateOfBirth())
                .gender(s.getGender())
                .address(s.getAddress())
                .phone(s.getPhone())
                .departmentId(s.getDepartment() != null ? s.getDepartment().getId() : null)
                .departmentName(s.getDepartment() != null ? s.getDepartment().getName() : null)
                .admissionYear(s.getAdmissionYear())
                .currentSemester(s.getCurrentSemester())
                .photoUrl(s.getPhotoUrl())
                .build();
    }
}
