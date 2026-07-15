package com.cms.dto;

import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PaymentResponse {
    private Long id;
    private Long feeId;
    private BigDecimal amountPaid;
    private LocalDateTime paymentDate;
    private String mode;
    private String transactionRef;
}
