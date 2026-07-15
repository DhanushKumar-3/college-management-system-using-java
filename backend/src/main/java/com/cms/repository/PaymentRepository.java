package com.cms.repository;

import com.cms.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    List<Payment> findByFeeId(Long feeId);
    List<Payment> findByFeeStudentId(Long studentId);
}
