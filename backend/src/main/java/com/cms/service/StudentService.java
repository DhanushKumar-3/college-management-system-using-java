package com.cms.service;

import com.cms.dto.StudentRequest;
import com.cms.dto.StudentResponse;
import java.util.List;

public interface StudentService {
    StudentResponse create(StudentRequest request);
    StudentResponse update(Long id, StudentRequest request);
    void delete(Long id);
    StudentResponse getById(Long id);
    List<StudentResponse> getAll();
    List<StudentResponse> search(String name, Long departmentId, Integer semester);
}
