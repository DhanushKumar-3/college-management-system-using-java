package com.cms.dto;

import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentRequest {

    // Required only when creating a new student (creates linked user account)
    private String username;
    private String password;

    @NotBlank(message = "Email is required")
    @Email
    private String email;

    @NotBlank(message = "Roll number is required")
    private String rollNumber;

    @NotBlank(message = "Name is required")
    private String name;

    private LocalDate dateOfBirth;
    private String gender;
    private String address;
    private String phone;

    @NotNull(message = "Department is required")
    private Long departmentId;

    private Integer admissionYear;
    private Integer currentSemester;
    private String photoUrl;
}
