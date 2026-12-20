package com.example.expense_tracker.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class VerifyPasswordRequest {

    @NotBlank(message = "Password is required")
    private String password;
}
