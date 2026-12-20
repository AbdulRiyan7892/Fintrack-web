package com.example.expense_tracker.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

import java.time.LocalDate;

@Data
public class BulkDeleteTransactionsRequest {

    private LocalDate fromDate;

    private LocalDate toDate;

    @NotBlank(message = "Password confirmation is required")
    private String password;
}
