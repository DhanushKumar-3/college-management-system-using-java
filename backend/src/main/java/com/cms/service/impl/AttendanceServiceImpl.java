package com.cms.service.impl;

import com.cms.dto.*;
import com.cms.entity.*;
import com.cms.exception.BadRequestException;
import com.cms.exception.ResourceNotFoundException;
import com.cms.repository.*;
import com.cms.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class AttendanceServiceImpl implements AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;
    private final FacultyRepository facultyRepository;

    @Override
    public AttendanceResponse mark(AttendanceRequest request) {
        Student student = studentRepository.findById(request.getStudentId())
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + request.getStudentId()));
        Course course = courseRepository.findById(request.getCourseId())
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + request.getCourseId()));

        Faculty markedBy = null;
        if (request.getMarkedByFacultyId() != null) {
            markedBy = facultyRepository.findById(request.getMarkedByFacultyId())
                    .orElseThrow(() -> new ResourceNotFoundException("Faculty not found with id: " + request.getMarkedByFacultyId()));
        }

        AttendanceStatus status = parseStatus(request.getStatus());

        Attendance attendance = attendanceRepository
                .findByStudentIdAndCourseIdAndAttendanceDate(request.getStudentId(), request.getCourseId(), request.getAttendanceDate())
                .orElse(Attendance.builder()
                        .student(student)
                        .course(course)
                        .attendanceDate(request.getAttendanceDate())
                        .build());

        attendance.setStatus(status);
        attendance.setMarkedBy(markedBy);

        return toResponse(attendanceRepository.save(attendance));
    }

    @Override
    public List<AttendanceResponse> markBulk(BulkAttendanceRequest request) {
        Course course = courseRepository.findById(request.getCourseId())
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + request.getCourseId()));

        Faculty markedBy = null;
        if (request.getMarkedByFacultyId() != null) {
            markedBy = facultyRepository.findById(request.getMarkedByFacultyId())
                    .orElseThrow(() -> new ResourceNotFoundException("Faculty not found with id: " + request.getMarkedByFacultyId()));
        }

        List<AttendanceResponse> results = new java.util.ArrayList<>();
        for (BulkAttendanceRequest.StudentAttendanceEntry entry : request.getEntries()) {
            Student student = studentRepository.findById(entry.getStudentId())
                    .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + entry.getStudentId()));

            Attendance attendance = attendanceRepository
                    .findByStudentIdAndCourseIdAndAttendanceDate(entry.getStudentId(), request.getCourseId(), request.getAttendanceDate())
                    .orElse(Attendance.builder()
                            .student(student)
                            .course(course)
                            .attendanceDate(request.getAttendanceDate())
                            .build());

            attendance.setStatus(parseStatus(entry.getStatus()));
            attendance.setMarkedBy(markedBy);
            results.add(toResponse(attendanceRepository.save(attendance)));
        }
        return results;
    }

    @Override
    @Transactional(readOnly = true)
    public List<AttendanceResponse> getByStudent(Long studentId) {
        return attendanceRepository.findByStudentId(studentId).stream().map(this::toResponse).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<AttendanceResponse> getByStudentAndCourse(Long studentId, Long courseId) {
        return attendanceRepository.findByStudentIdAndCourseId(studentId, courseId).stream().map(this::toResponse).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public AttendancePercentageResponse getPercentage(Long studentId, Long courseId) {
        Course course = courseRepository.findById(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course not found with id: " + courseId));

        long total = attendanceRepository.countByStudentIdAndCourseId(studentId, courseId);
        long present = attendanceRepository.countByStudentIdAndCourseIdAndStatus(studentId, courseId, AttendanceStatus.PRESENT);
        double percentage = total == 0 ? 0.0 : (present * 100.0) / total;

        return AttendancePercentageResponse.builder()
                .studentId(studentId)
                .courseId(courseId)
                .courseName(course.getName())
                .totalClasses(total)
                .presentCount(present)
                .percentage(Math.round(percentage * 100.0) / 100.0)
                .build();
    }

    private AttendanceStatus parseStatus(String status) {
        try {
            return AttendanceStatus.valueOf(status.toUpperCase());
        } catch (Exception ex) {
            throw new BadRequestException("Invalid attendance status: " + status);
        }
    }

    private AttendanceResponse toResponse(Attendance a) {
        return AttendanceResponse.builder()
                .id(a.getId())
                .studentId(a.getStudent().getId())
                .studentName(a.getStudent().getName())
                .courseId(a.getCourse().getId())
                .courseName(a.getCourse().getName())
                .attendanceDate(a.getAttendanceDate())
                .status(a.getStatus().name())
                .build();
    }
}
