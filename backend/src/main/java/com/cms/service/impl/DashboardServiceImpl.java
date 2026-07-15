package com.cms.service.impl;

import com.cms.dto.DashboardResponse;
import com.cms.entity.AttendanceStatus;
import com.cms.entity.Fee;
import com.cms.entity.Payment;
import com.cms.repository.*;
import com.cms.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardServiceImpl implements DashboardService {

    private final StudentRepository studentRepository;
    private final FacultyRepository facultyRepository;
    private final DepartmentRepository departmentRepository;
    private final CourseRepository courseRepository;
    private final AttendanceRepository attendanceRepository;
    private final FeeRepository feeRepository;

    @Override
    public DashboardResponse getSummary() {
        long totalStudents = studentRepository.count();
        long totalFaculty = facultyRepository.count();
        long totalDepartments = departmentRepository.count();
        long totalCourses = courseRepository.count();

        long totalAttendance = attendanceRepository.count();
        long presentCount = attendanceRepository.findAll().stream()
                .filter(a -> a.getStatus() == AttendanceStatus.PRESENT)
                .count();
        double overallAttendancePercentage = totalAttendance == 0 ? 0.0 : (presentCount * 100.0) / totalAttendance;

        List<Fee> fees = feeRepository.findAll();
        BigDecimal totalCollected = fees.stream()
                .flatMap(f -> f.getPayments().stream())
                .map(Payment::getAmountPaid)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalAssessed = fees.stream()
                .map(Fee::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalPending = totalAssessed.subtract(totalCollected);

        return DashboardResponse.builder()
                .totalStudents(totalStudents)
                .totalFaculty(totalFaculty)
                .totalDepartments(totalDepartments)
                .totalCourses(totalCourses)
                .overallAttendancePercentage(Math.round(overallAttendancePercentage * 100.0) / 100.0)
                .totalFeesCollected(totalCollected)
                .totalFeesPending(totalPending)
                .build();
    }
}
