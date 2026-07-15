package com.cms.dto;

import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MarkRequest {
    @NotNull(message = "Exam is required")
    private Long examId;

    @NotNull(message = "Student is required")
    private Long studentId;

    @NotNull(message = "Marks obtained is required")
    private Double marksObtained;
}
