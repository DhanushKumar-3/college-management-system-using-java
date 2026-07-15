package com.cms.repository;

import com.cms.entity.Fee;
import com.cms.entity.FeeStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FeeRepository extends JpaRepository<Fee, Long> {
    List<Fee> findByStudentId(Long studentId);
    List<Fee> findByStatus(FeeStatus status);
}
