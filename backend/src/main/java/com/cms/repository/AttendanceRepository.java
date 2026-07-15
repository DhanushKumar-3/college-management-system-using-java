package com.cms.repository;

import com.cms.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByStudentId(Long studentId);
    List<Attendance> findByStudentIdAndCourseId(Long studentId, Long courseId);
    List<Attendance> findByCourseIdAndAttendanceDate(Long courseId, LocalDate date);
    Optional<Attendance> findByStudentIdAndCourseIdAndAttendanceDate(Long studentId, Long courseId, LocalDate date);
    long countByStudentIdAndCourseId(Long studentId, Long courseId);
    long countByStudentIdAndCourseIdAndStatus(Long studentId, Long courseId, com.cms.entity.AttendanceStatus status);
}
