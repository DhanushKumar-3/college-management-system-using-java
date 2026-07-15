package com.cms.service;

import com.cms.dto.FacultyRequest;
import com.cms.dto.FacultyResponse;
import java.util.List;

public interface FacultyService {
    FacultyResponse create(FacultyRequest request);
    FacultyResponse update(Long id, FacultyRequest request);
    void delete(Long id);
    FacultyResponse getById(Long id);
    List<FacultyResponse> getAll();
    List<FacultyResponse> getByDepartment(Long departmentId);
}
