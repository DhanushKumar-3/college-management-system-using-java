package com.cms.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AttendancePercentageResponse {
    private Long studentId;
    private Long courseId;
    private String courseName;
    private long totalClasses;
    private long presentCount;
    private double percentage;
}
