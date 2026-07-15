package com.cms.dto;

import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AttendanceRequest {
    @NotNull(message = "Student is required")
    private Long studentId;

    @NotNull(message = "Course is required")
    private Long courseId;

    @NotNull(message = "Date is required")
    private LocalDate attendanceDate;

    @NotNull(message = "Status is required")
    private String status; // PRESENT / ABSENT

    private Long markedByFacultyId;
}
