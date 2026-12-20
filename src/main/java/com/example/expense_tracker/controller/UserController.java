package com.example.expense_tracker.controller;

import com.example.expense_tracker.dto.request.ChangePasswordRequest;
import com.example.expense_tracker.dto.request.SettingsRequest;
import com.example.expense_tracker.dto.request.UpdateProfileRequest;
import com.example.expense_tracker.dto.request.VerifyPasswordRequest;
import com.example.expense_tracker.dto.response.ApiResponse;
import com.example.expense_tracker.dto.response.SettingsResponse;
import com.example.expense_tracker.dto.response.UserResponse;
import com.example.expense_tracker.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    public ApiResponse<UserResponse> getCurrentUser() {
        return ApiResponse.success(userService.getCurrentUser(), "User profile fetched successfully");
    }

    @GetMapping("/settings")
    public ApiResponse<SettingsResponse> getSettings() {
        return ApiResponse.success(userService.getSettings(), "Settings fetched successfully");
    }

    @PutMapping("/settings")
    public ApiResponse<SettingsResponse> updateSettings(@RequestBody SettingsRequest request) {
        return ApiResponse.success(userService.updateSettings(request), "Settings updated successfully");
    }

    @PutMapping("/profile")
    public ApiResponse<UserResponse> updateProfile(@RequestBody @Valid UpdateProfileRequest request) {
        return ApiResponse.success(userService.updateProfile(request), "Profile updated successfully");
    }

    @PutMapping("/change-password")
    public ApiResponse<Void> changePassword(@RequestBody @Valid ChangePasswordRequest request) {
        userService.changePassword(request);
        return ApiResponse.success(null, "Password updated successfully");
    }

    @PostMapping("/verify-password")
    public ApiResponse<Void> verifyPassword(@RequestBody @Valid VerifyPasswordRequest request) {
        userService.verifyPassword(request.getPassword());
        return ApiResponse.success(null, "Password verified");
    }

    @PostMapping("/delete-account")
    public ApiResponse<Void> deleteAccount(@RequestBody @Valid VerifyPasswordRequest request) {
        userService.deleteAccount(request.getPassword());
        return ApiResponse.success(null, "Account deleted successfully");
    }
}
