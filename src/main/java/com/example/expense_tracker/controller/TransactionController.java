package com.example.expense_tracker.controller;

import com.example.expense_tracker.dto.TransactionResponse;
import com.example.expense_tracker.dto.request.BulkDeleteTransactionsRequest;
import com.example.expense_tracker.dto.request.TransactionRequest;
import com.example.expense_tracker.dto.response.ApiResponse;
import com.example.expense_tracker.service.TransactionService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/transactions")
@RequiredArgsConstructor
public class TransactionController {

    private final TransactionService transactionService;

    @PostMapping
    public ApiResponse<TransactionResponse> addTransaction(
            @Valid @RequestBody TransactionRequest request) {
        return ApiResponse.success(
                transactionService.addTransaction(request),
                "Transaction created successfully"
        );
    }

    @GetMapping
    public ApiResponse<Page<TransactionResponse>> getAllTransactions(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "100") int size) {
        return ApiResponse.success(
                transactionService.getAllTransactions(page, size),
                "Transactions fetched successfully"
        );
    }

    @GetMapping("/{id}")
    public TransactionResponse getTransaction(@PathVariable Long id) {
        return transactionService.getTransaction(id);
    }

    @PutMapping("/{id}")
    public TransactionResponse updateTransaction(
            @PathVariable Long id,
            @Valid @RequestBody TransactionRequest request) {
        return transactionService.updateTransaction(id, request);
    }

    @DeleteMapping("/{id}")
    public void deleteTransaction(@PathVariable Long id) {
        transactionService.deleteTransaction(id);
    }

    @PostMapping("/delete-by-range")
    public ApiResponse<Map<String, Integer>> deleteByRange(
            @Valid @RequestBody BulkDeleteTransactionsRequest request) {
        int deleted = transactionService.deleteTransactionsByRange(request);
        String msg = deleted == 0
                ? "No transactions found for deletion."
                : deleted + " transaction" + (deleted == 1 ? "" : "s") + " deleted successfully.";
        return ApiResponse.success(Map.of("deletedCount", deleted), msg);
    }

    @PostMapping("/delete-all")
    public ApiResponse<Map<String, Integer>> deleteAll(
            @Valid @RequestBody BulkDeleteTransactionsRequest request) {
        int deleted = transactionService.deleteAllTransactions(request);
        String msg = deleted == 0
                ? "No transactions found for deletion."
                : deleted + " transaction" + (deleted == 1 ? "" : "s") + " deleted successfully.";
        return ApiResponse.success(Map.of("deletedCount", deleted), msg);
    }
}
