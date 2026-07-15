package com.cms.dto;

import lombok.*;
import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardResponse {
    private long totalStudents;
    private long totalFaculty;
    private long totalDepartments;
    private long totalCourses;
    private double overallAttendancePercentage;
    private BigDecimal totalFeesCollected;
    private BigDecimal totalFeesPending;
}
