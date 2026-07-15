package com.cms.dto;

import jakarta.validation.constraints.NotNull;
import lombok.*;
import java.math.BigDecimal;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PaymentRequest {
    @NotNull(message = "Fee is required")
    private Long feeId;

    @NotNull(message = "Amount paid is required")
    private BigDecimal amountPaid;

    private String mode;
    private String transactionRef;
}
