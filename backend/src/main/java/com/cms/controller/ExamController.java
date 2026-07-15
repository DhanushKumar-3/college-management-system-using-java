package com.cms.controller;

import com.cms.dto.ApiResponse;
import com.cms.dto.ExamDto;
import com.cms.service.ExamService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/exams")
@RequiredArgsConstructor
public class ExamController {

    private final ExamService examService;

    @PostMapping
    public ResponseEntity<ExamDto> create(@Valid @RequestBody ExamDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(examService.create(dto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ExamDto> update(@PathVariable Long id, @Valid @RequestBody ExamDto dto) {
        return ResponseEntity.ok(examService.update(id, dto));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> delete(@PathVariable Long id) {
        examService.delete(id);
        return ResponseEntity.ok(ApiResponse.of(true, "Exam deleted successfully"));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ExamDto> getById(@PathVariable Long id) {
        return ResponseEntity.ok(examService.getById(id));
    }

    @GetMapping
    public ResponseEntity<List<ExamDto>> getAll() {
        return ResponseEntity.ok(examService.getAll());
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<ExamDto>> getByCourse(@PathVariable Long courseId) {
        return ResponseEntity.ok(examService.getByCourse(courseId));
    }
}
