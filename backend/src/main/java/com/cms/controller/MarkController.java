package com.cms.controller;

import com.cms.dto.MarkRequest;
import com.cms.dto.MarkResponse;
import com.cms.dto.SemesterResultResponse;
import com.cms.service.MarkService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/marks")
@RequiredArgsConstructor
public class MarkController {

    private final MarkService markService;

    @PostMapping
    public ResponseEntity<MarkResponse> enter(@Valid @RequestBody MarkRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(markService.enterMarks(request));
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<MarkResponse>> getByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(markService.getByStudent(studentId));
    }

    @GetMapping("/exam/{examId}")
    public ResponseEntity<List<MarkResponse>> getByExam(@PathVariable Long examId) {
        return ResponseEntity.ok(markService.getByExam(examId));
    }

    @GetMapping("/student/{studentId}/semester-result")
    public ResponseEntity<SemesterResultResponse> getSemesterResult(
            @PathVariable Long studentId,
            @RequestParam(required = false) Integer semester) {
        return ResponseEntity.ok(markService.getSemesterResult(studentId, semester));
    }
}
