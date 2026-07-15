package com.cms.service;

import com.cms.dto.CourseDto;
import java.util.List;

public interface CourseService {
    CourseDto create(CourseDto dto);
    CourseDto update(Long id, CourseDto dto);
    void delete(Long id);
    CourseDto getById(Long id);
    List<CourseDto> getAll();
    CourseDto assignFaculty(Long courseId, Long facultyId);
}
