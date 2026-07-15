package com.cms.dto;

import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FeeDto {
    private Long id;

    @NotNull(message = "Student is required")
    private Long studentId;
    private String studentName;

    @NotNull(message = "Semester is required")
    private Integer semester;

    @NotNull(message = "Total amount is required")
    private BigDecimal totalAmount;

    private LocalDate dueDate;
    private String status;
    private BigDecimal amountPaid;
    private BigDecimal balanceDue;
}
