package com.cms.service.impl;

import com.cms.dto.ExamDto;
import com.cms.entity.Course;
import com.cms.entity.Exam;
import com.cms.exception.ResourceNotFoundException;
import com.cms.repository.CourseRepository;
import com.cms.repository.ExamRepository;
import com.cms.service.ExamService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ExamServiceImpl implements ExamService {

    private final ExamRepository examRepository;
    private final CourseRepository courseRepository;

    @Override
    public ExamDto create(ExamDto dto) {
        Course course = courseRepository.findById(dto.getCourseId())
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + dto.getCourseId()));

        Exam exam = Exam.builder()
                .name(dto.getName())
                .course(course)
                .examDate(dto.getExamDate())
                .maxMarks(dto.getMaxMarks())
                .semester(dto.getSemester())
                .build();

        return toDto(examRepository.save(exam));
    }

    @Override
    public ExamDto update(Long id, ExamDto dto) {
        Exam exam = findEntity(id);
        Course course = courseRepository.findById(dto.getCourseId())
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + dto.getCourseId()));

        exam.setName(dto.getName());
        exam.setCourse(course);
        exam.setExamDate(dto.getExamDate());
        exam.setMaxMarks(dto.getMaxMarks());
        exam.setSemester(dto.getSemester());

        return toDto(examRepository.save(exam));
    }

    @Override
    public void delete(Long id) {
        examRepository.delete(findEntity(id));
    }

    @Override
    @Transactional(readOnly = true)
    public ExamDto getById(Long id) {
        return toDto(findEntity(id));
    }

    @Override
    @Transactional(readOnly = true)
    public List<ExamDto> getAll() {
        return examRepository.findAll().stream().map(this::toDto).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ExamDto> getByCourse(Long courseId) {
        return examRepository.findByCourseId(courseId).stream().map(this::toDto).toList();
    }

    private Exam findEntity(Long id) {
        return examRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Exam not found with id: " + id));
    }

    private ExamDto toDto(Exam e) {
        return ExamDto.builder()
                .id(e.getId())
                .name(e.getName())
                .courseId(e.getCourse().getId())
                .courseName(e.getCourse().getName())
                .examDate(e.getExamDate())
                .maxMarks(e.getMaxMarks())
                .semester(e.getSemester())
                .build();
    }
}
