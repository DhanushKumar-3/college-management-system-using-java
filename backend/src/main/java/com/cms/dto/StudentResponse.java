package com.cms.dto;

import lombok.*;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StudentResponse {
    private Long id;
    private String username;
    private String email;
    private String rollNumber;
    private String name;
    private LocalDate dateOfBirth;
    private String gender;
    private String address;
    private String phone;
    private Long departmentId;
    private String departmentName;
    private Integer admissionYear;
    private Integer currentSemester;
    private String photoUrl;
}
