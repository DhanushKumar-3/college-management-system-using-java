package com.cms.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ExamDto {
    private Long id;

    @NotBlank(message = "Exam name is required")
    private String name;

    @NotNull(message = "Course is required")
    private Long courseId;
    private String courseName;

    @NotNull(message = "Exam date is required")
    private LocalDate examDate;

    @NotNull(message = "Max marks is required")
    private Integer maxMarks;

    private Integer semester;
}
