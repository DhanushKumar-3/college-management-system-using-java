package com.cms.dto;

import lombok.*;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApiResponse {
    private boolean success;
    private String message;
    @Builder.Default
    private LocalDateTime timestamp = LocalDateTime.now();

    public static ApiResponse of(boolean success, String message) {
        return ApiResponse.builder().success(success).message(message).build();
    }
}
