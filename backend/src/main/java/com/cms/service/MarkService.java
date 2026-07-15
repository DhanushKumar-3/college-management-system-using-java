package com.cms.service;

import com.cms.dto.MarkRequest;
import com.cms.dto.MarkResponse;
import com.cms.dto.SemesterResultResponse;
import java.util.List;

public interface MarkService {
    MarkResponse enterMarks(MarkRequest request);
    List<MarkResponse> getByStudent(Long studentId);
    List<MarkResponse> getByExam(Long examId);
    SemesterResultResponse getSemesterResult(Long studentId, Integer semester);
}
