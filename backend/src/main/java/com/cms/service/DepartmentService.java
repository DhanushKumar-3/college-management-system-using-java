package com.cms.service;

import com.cms.dto.DepartmentDto;
import java.util.List;

public interface DepartmentService {
    DepartmentDto create(DepartmentDto dto);
    DepartmentDto update(Long id, DepartmentDto dto);
    void delete(Long id);
    DepartmentDto getById(Long id);
    List<DepartmentDto> getAll();
}
