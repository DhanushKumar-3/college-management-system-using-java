package com.cms.service;

import com.cms.dto.EnrollmentRequest;
import com.cms.dto.EnrollmentResponse;
import java.util.List;

public interface EnrollmentService {
    EnrollmentResponse enroll(EnrollmentRequest request);
    void removeEnrollment(Long enrollmentId);
    List<EnrollmentResponse> getByStudent(Long studentId);
    List<EnrollmentResponse> getByCourse(Long courseId);
}
