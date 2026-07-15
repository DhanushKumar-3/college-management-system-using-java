package com.cms.service.impl;

import com.cms.dto.MarkRequest;
import com.cms.dto.MarkResponse;
import com.cms.dto.SemesterResultResponse;
import com.cms.entity.Exam;
import com.cms.entity.Mark;
import com.cms.entity.Student;
import com.cms.exception.ResourceNotFoundException;
import com.cms.repository.ExamRepository;
import com.cms.repository.MarkRepository;
import com.cms.repository.StudentRepository;
import com.cms.service.MarkService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class MarkServiceImpl implements MarkService {

    private final MarkRepository markRepository;
    private final ExamRepository examRepository;
    private final StudentRepository studentRepository;

    @Override
    public MarkResponse enterMarks(MarkRequest request) {
        Exam exam = examRepository.findById(request.getExamId())
                .orElseThrow(() -> new ResourceNotFoundException("Exam not found with id: " + request.getExamId()));
        Student student = studentRepository.findById(request.getStudentId())
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + request.getStudentId()));

        Mark mark = markRepository.findByExamIdAndStudentId(request.getExamId(), request.getStudentId())
                .orElse(Mark.builder().exam(exam).student(student).build());

        mark.setMarksObtained(request.getMarksObtained());
        mark.setGrade(calculateGrade(request.getMarksObtained(), exam.getMaxMarks()));

        return toResponse(markRepository.save(mark));
    }

    @Override
    @Transactional(readOnly = true)
    public List<MarkResponse> getByStudent(Long studentId) {
        return markRepository.findByStudentId(studentId).stream().map(this::toResponse).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<MarkResponse> getByExam(Long examId) {
        return markRepository.findByExamId(examId).stream().map(this::toResponse).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public SemesterResultResponse getSemesterResult(Long studentId, Integer semester) {
        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + studentId));

        List<MarkResponse> marks = markRepository.findByStudentId(studentId).stream()
                .filter(m -> semester == null || (m.getExam().getSemester() != null && m.getExam().getSemester().equals(semester)))
                .map(this::toResponse)
                .toList();

        double totalObtained = marks.stream().mapToDouble(MarkResponse::getMarksObtained).sum();
        double totalMax = marks.stream().mapToDouble(m -> m.getMaxMarks() == null ? 0 : m.getMaxMarks()).sum();
        double percentage = totalMax == 0 ? 0.0 : (totalObtained * 100.0) / totalMax;

        return SemesterResultResponse.builder()
                .studentId(studentId)
                .studentName(student.getName())
                .semester(semester)
                .marks(marks)
                .totalObtained(totalObtained)
                .totalMax(totalMax)
                .percentage(Math.round(percentage * 100.0) / 100.0)
                .build();
    }

    private String calculateGrade(double obtained, int max) {
        double pct = max == 0 ? 0 : (obtained * 100.0) / max;
        if (pct >= 90) return "A+";
        if (pct >= 80) return "A";
        if (pct >= 70) return "B+";
        if (pct >= 60) return "B";
        if (pct >= 50) return "C";
        if (pct >= 40) return "D";
        return "F";
    }

    private MarkResponse toResponse(Mark m) {
        return MarkResponse.builder()
                .id(m.getId())
                .examId(m.getExam().getId())
                .examName(m.getExam().getName())
                .studentId(m.getStudent().getId())
                .studentName(m.getStudent().getName())
                .marksObtained(m.getMarksObtained())
                .maxMarks(m.getExam().getMaxMarks())
                .grade(m.getGrade())
                .build();
    }
}
