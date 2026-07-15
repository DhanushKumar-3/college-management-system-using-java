package com.cms.service.impl;

import com.cms.dto.FeeDto;
import com.cms.dto.PaymentRequest;
import com.cms.dto.PaymentResponse;
import com.cms.entity.*;
import com.cms.exception.BadRequestException;
import com.cms.exception.ResourceNotFoundException;
import com.cms.repository.FeeRepository;
import com.cms.repository.PaymentRepository;
import com.cms.repository.StudentRepository;
import com.cms.service.FeeService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class FeeServiceImpl implements FeeService {

    private final FeeRepository feeRepository;
    private final PaymentRepository paymentRepository;
    private final StudentRepository studentRepository;

    @Override
    public FeeDto create(FeeDto dto) {
        Student student = studentRepository.findById(dto.getStudentId())
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + dto.getStudentId()));

        Fee fee = Fee.builder()
                .student(student)
                .semester(dto.getSemester())
                .totalAmount(dto.getTotalAmount())
                .dueDate(dto.getDueDate())
                .status(FeeStatus.PENDING)
                .build();

        return toDto(feeRepository.save(fee));
    }

    @Override
    @Transactional(readOnly = true)
    public List<FeeDto> getByStudent(Long studentId) {
        return feeRepository.findByStudentId(studentId).stream().map(this::toDto).toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<FeeDto> getPendingDues() {
        return feeRepository.findAll().stream()
                .map(this::toDto)
                .filter(f -> f.getBalanceDue().compareTo(BigDecimal.ZERO) > 0)
                .toList();
    }

    @Override
    public PaymentResponse recordPayment(PaymentRequest request) {
        Fee fee = feeRepository.findById(request.getFeeId())
                .orElseThrow(() -> new ResourceNotFoundException("Fee record not found with id: " + request.getFeeId()));

        BigDecimal alreadyPaid = fee.getPayments().stream()
                .map(Payment::getAmountPaid)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal newTotalPaid = alreadyPaid.add(request.getAmountPaid());
        if (newTotalPaid.compareTo(fee.getTotalAmount()) > 0) {
            throw new BadRequestException("Payment exceeds the total due amount");
        }

        Payment payment = Payment.builder()
                .fee(fee)
                .amountPaid(request.getAmountPaid())
                .mode(request.getMode())
                .transactionRef(request.getTransactionRef())
                .build();
        payment = paymentRepository.save(payment);

        if (newTotalPaid.compareTo(fee.getTotalAmount()) == 0) {
            fee.setStatus(FeeStatus.PAID);
        } else {
            fee.setStatus(FeeStatus.PARTIALLY_PAID);
        }
        feeRepository.save(fee);

        return toPaymentResponse(payment);
    }

    @Override
    @Transactional(readOnly = true)
    public List<PaymentResponse> getPaymentHistory(Long studentId) {
        return paymentRepository.findByFeeStudentId(studentId).stream().map(this::toPaymentResponse).toList();
    }

    private FeeDto toDto(Fee f) {
        BigDecimal paid = f.getPayments().stream()
                .map(Payment::getAmountPaid)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal balance = f.getTotalAmount().subtract(paid);

        return FeeDto.builder()
                .id(f.getId())
                .studentId(f.getStudent().getId())
                .studentName(f.getStudent().getName())
                .semester(f.getSemester())
                .totalAmount(f.getTotalAmount())
                .dueDate(f.getDueDate())
                .status(f.getStatus().name())
                .amountPaid(paid)
                .balanceDue(balance)
                .build();
    }

    private PaymentResponse toPaymentResponse(Payment p) {
        return PaymentResponse.builder()
                .id(p.getId())
                .feeId(p.getFee().getId())
                .amountPaid(p.getAmountPaid())
                .paymentDate(p.getPaymentDate())
                .mode(p.getMode())
                .transactionRef(p.getTransactionRef())
                .build();
    }
}
