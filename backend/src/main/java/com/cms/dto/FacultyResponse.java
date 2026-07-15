package com.cms.dto;

import lombok.*;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FacultyResponse {
    private Long id;
    private String username;
    private String email;
    private String name;
    private String designation;
    private Long departmentId;
    private String departmentName;
    private String phone;
    private LocalDate joiningDate;
}
