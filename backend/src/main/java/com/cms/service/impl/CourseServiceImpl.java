package com.cms.service.impl;

import com.cms.dto.CourseDto;
import com.cms.entity.Course;
import com.cms.entity.Department;
import com.cms.entity.Faculty;
import com.cms.exception.DuplicateResourceException;
import com.cms.exception.ResourceNotFoundException;
import com.cms.repository.CourseRepository;
import com.cms.repository.DepartmentRepository;
import com.cms.repository.FacultyRepository;
import com.cms.service.CourseService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class CourseServiceImpl implements CourseService {

    private final CourseRepository courseRepository;
    private final DepartmentRepository departmentRepository;
    private final FacultyRepository facultyRepository;

    @Override
    public CourseDto create(CourseDto dto) {
        if (courseRepository.findByCode(dto.getCode()).isPresent()) {
            throw new DuplicateResourceException("Course code already exists: " + dto.getCode());
        }
        Department department = departmentRepository.findById(dto.getDepartmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + dto.getDepartmentId()));

        Faculty faculty = null;
        if (dto.getFacultyId() != null) {
            faculty = facultyRepository.findById(dto.getFacultyId())
                    .orElseThrow(() -> new ResourceNotFoundException("Faculty not found with id: " + dto.getFacultyId()));
        }

        Course course = Course.builder()
                .name(dto.getName())
                .code(dto.getCode())
                .credits(dto.getCredits())
                .semester(dto.getSemester())
                .department(department)
                .faculty(faculty)
                .build();

        return toDto(courseRepository.save(course));
    }

    @Override
    public CourseDto update(Long id, CourseDto dto) {
        Course course = findEntity(id);
        Department department = departmentRepository.findById(dto.getDepartmentId())
                .orElseThrow(() -> new ResourceNotFoundException("Department not found with id: " + dto.getDepartmentId()));

        course.setName(dto.getName());
        course.setCredits(dto.getCredits());
        course.setSemester(dto.getSemester());
        course.setDepartment(department);

        if (dto.getFacultyId() != null) {
            Faculty faculty = facultyRepository.findById(dto.getFacultyId())
                    .orElseThrow(() -> new ResourceNotFoundException("Faculty not found with id: " + dto.getFacultyId()));
            course.setFaculty(faculty);
        }

        return toDto(courseRepository.save(course));
    }

    @Override
    public void delete(Long id) {
        courseRepository.delete(findEntity(id));
    }

    @Override
    @Transactional(readOnly = true)
    public CourseDto getById(Long id) {
        return toDto(findEntity(id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<CourseDto> getAll() {
        return courseRepository.findAll().stream().map(this::toDto).toList();
    }

    @Override
    public CourseDto assignFaculty(Long courseId, Long facultyId) {
        Course course = findEntity(courseId);
        Faculty faculty = facultyRepository.findById(facultyId)
                .orElseThrow(() -> new ResourceNotFoundException("Faculty not found with id: " + facultyId));
        course.setFaculty(faculty);
        return toDto(courseRepository.save(course));
    }

    private Course findEntity(Long id) {
        return courseRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + id));
    }

    private CourseDto toDto(Course c) {
        return CourseDto.builder()
                .id(c.getId())
                .name(c.getName())
                .code(c.getCode())
                .credits(c.getCredits())
                .semester(c.getSemester())
                .departmentId(c.getDepartment() != null ? c.getDepartment().getId() : null)
                .departmentName(c.getDepartment() != null ? c.getDepartment().getName() : null)
                .facultyId(c.getFaculty() != null ? c.getFaculty().getId() : null)
                .facultyName(c.getFaculty() != null ? c.getFaculty().getName() : null)
                .build();
    }
}
