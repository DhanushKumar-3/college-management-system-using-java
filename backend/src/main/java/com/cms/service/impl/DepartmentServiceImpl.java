package com.cms.service.impl;

import com.cms.dto.DepartmentDto;
import com.cms.entity.Department;
import com.cms.exception.DuplicateResourceException;
import com.cms.exception.ResourceNotFoundException;
import com.cms.repository.DepartmentRepository;
import com.cms.service.DepartmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class DepartmentServiceImpl implements DepartmentService {

    private final DepartmentRepository departmentRepository;

    @Override
    public DepartmentDto create(DepartmentDto dto) {
        if (departmentRepository.existsByCode(dto.getCode())) {
            throw new DuplicateResourceException("Department code already exists: " + dto.getCode());
        }
        if (departmentRepository.existsByName(dto.getName())) {
            throw new DuplicateResourceException("Department name already exists: " + dto.getName());
        }
        Department department = Department.builder()
                .name(dto.getName())
                .code(dto.getCode())
                .hodName(dto.getHodName())
                .build();
        return toDto(departmentRepository.save(department));
    }

    @Override
    public DepartmentDto update(Long id, DepartmentDto dto) {
        Department department = findEntity(id);
        department.setName(dto.getName());
        department.setCode(dto.getCode());
        department.setHodName(dto.getHodName());
        return toDto(departmentRepository.save(department));
    }

    @Override
    public void delete(Long id) {
        Department department = findEntity(id);
        departmentRepository.delete(department);
    }

    @Override
    @Transactional(readOnly = true)
    public DepartmentDto getById(Long id) {
        return toDto(findEntity(id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<DepartmentDto> getAll() {
        return departmentRepository.findAll().stream().map(this::toDto).toList();
    }

    private Department findEntity(Long id) {
        return departmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + id));
    }

    private DepartmentDto toDto(Department d) {
        return DepartmentDto.builder()
                .id(d.getId())
                .name(d.getName())
                .code(d.getCode())
                .hodName(d.getHodName())
                .build();
    }
}
