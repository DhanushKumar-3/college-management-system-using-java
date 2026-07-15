package com.cms.dto;

import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.time.LocalDate;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BulkAttendanceRequest {
    @NotNull
    private Long courseId;

    @NotNull
    private LocalDate attendanceDate;

    private Long markedByFacultyId;

    // list of {studentId, status}
    private List<StudentAttendanceEntry> entries;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class StudentAttendanceEntry {
        private Long studentId;
        private String status;
    }
}
