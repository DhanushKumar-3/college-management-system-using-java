package com.cms.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MarkResponse {
    private Long id;
    private Long examId;
    private String examName;
    private Long studentId;
    private String studentName;
    private Double marksObtained;
    private Integer maxMarks;
    private String grade;
}
