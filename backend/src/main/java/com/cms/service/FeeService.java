package com.cms.service;

import com.cms.dto.FeeDto;
import com.cms.dto.PaymentRequest;
import com.cms.dto.PaymentResponse;
import java.util.List;

public interface FeeService {
    FeeDto create(FeeDto dto);
    List<FeeDto> getByStudent(Long studentId);
    List<FeeDto> getPendingDues();
    PaymentResponse recordPayment(PaymentRequest request);
    List<PaymentResponse> getPaymentHistory(Long studentId);
}
