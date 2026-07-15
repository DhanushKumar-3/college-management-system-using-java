package com.cms.controller;

import com.cms.dto.*;
import com.cms.service.AttendanceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@RequiredArgsConstructor
public class AttendanceController {

    private final AttendanceService attendanceService;

    @PostMapping
    public ResponseEntity<AttendanceResponse> mark(@Valid @RequestBody AttendanceRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(attendanceService.mark(request));
    }

    @PostMapping("/bulk")
    public ResponseEntity<List<AttendanceResponse>> markBulk(@Valid @RequestBody BulkAttendanceRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(attendanceService.markBulk(request));
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<AttendanceResponse>> getByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(attendanceService.getByStudent(studentId));
    }

    @GetMapping("/student/{studentId}/course/{courseId}")
    public ResponseEntity<List<AttendanceResponse>> getByStudentAndCourse(
            @PathVariable Long studentId, @PathVariable Long courseId) {
        return ResponseEntity.ok(attendanceService.getByStudentAndCourse(studentId, courseId));
    }

    @GetMapping("/student/{studentId}/course/{courseId}/percentage")
    public ResponseEntity<AttendancePercentageResponse> getPercentage(
            @PathVariable Long studentId, @PathVariable Long courseId) {
        return ResponseEntity.ok(attendanceService.getPercentage(studentId, courseId));
    }
}
