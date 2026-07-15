package com.cms.service;

import com.cms.dto.ExamDto;
import java.util.List;

public interface ExamService {
    ExamDto create(ExamDto dto);
    ExamDto update(Long id, ExamDto dto);
    void delete(Long id);
    ExamDto getById(Long id);
    List<ExamDto> getAll();
    List<ExamDto> getByCourse(Long courseId);
}
