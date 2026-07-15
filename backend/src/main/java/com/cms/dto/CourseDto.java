package com.cms.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CourseDto {
    private Long id;

    @NotBlank(message = "Course name is required")
    private String name;

    @NotBlank(message = "Course code is required")
    private String code;

    @NotNull(message = "Credits is required")
    private Integer credits;

    private Integer semester;

    @NotNull(message = "Department is required")
    private Long departmentId;
    private String departmentName;

    private Long facultyId;
    private String facultyName;
}
