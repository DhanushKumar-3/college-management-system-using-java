package com.cms.controller;

import com.cms.dto.FeeDto;
import com.cms.dto.PaymentRequest;
import com.cms.dto.PaymentResponse;
import com.cms.service.FeeService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/fees")
@RequiredArgsConstructor
public class FeeController {

    private final FeeService feeService;

    @PostMapping
    public ResponseEntity<FeeDto> create(@Valid @RequestBody FeeDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(feeService.create(dto));
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<FeeDto>> getByStudent(@PathVariable Long studentId) {
        return ResponseEntity.ok(feeService.getByStudent(studentId));
    }

    @GetMapping("/pending")
    public ResponseEntity<List<FeeDto>> getPendingDues() {
        return ResponseEntity.ok(feeService.getPendingDues());
    }

    @PostMapping("/payments")
    public ResponseEntity<PaymentResponse> recordPayment(@Valid @RequestBody PaymentRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(feeService.recordPayment(request));
    }

    @GetMapping("/payments/student/{studentId}")
    public ResponseEntity<List<PaymentResponse>> getPaymentHistory(@PathVariable Long studentId) {
        return ResponseEntity.ok(feeService.getPaymentHistory(studentId));
    }
}
