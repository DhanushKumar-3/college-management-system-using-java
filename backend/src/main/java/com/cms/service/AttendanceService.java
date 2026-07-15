package com.cms.service;

import com.cms.dto.*;
import java.util.List;

public interface AttendanceService {
    AttendanceResponse mark(AttendanceRequest request);
    List<AttendanceResponse> markBulk(BulkAttendanceRequest request);
    List<AttendanceResponse> getByStudent(Long studentId);
    List<AttendanceResponse> getByStudentAndCourse(Long studentId, Long courseId);
    AttendancePercentageResponse getPercentage(Long studentId, Long courseId);
}
