package com.cms.dto;

import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FacultyRequest {
    private String username;
    private String password;

    @NotBlank(message = "Email is required")
    @Email
    private String email;

    @NotBlank(message = "Name is required")
    private String name;

    private String designation;

    @NotNull(message = "Department is required")
    private Long departmentId;

    private String phone;
    private LocalDate joiningDate;
}
