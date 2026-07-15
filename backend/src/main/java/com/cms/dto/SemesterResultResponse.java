package com.cms.dto;

import lombok.*;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SemesterResultResponse {
    private Long studentId;
    private String studentName;
    private Integer semester;
    private List<MarkResponse> marks;
    private double totalObtained;
    private double totalMax;
    private double percentage;
}
