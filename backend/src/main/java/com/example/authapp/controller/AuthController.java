package com.example.authapp.controller;

import com.example.authapp.config.RefreshTokenService;
import com.example.authapp.dto.authDto.*;
import com.example.authapp.service.AuthService;
import com.example.authapp.service.ForgetPasswordService;
import com.example.authapp.service.OtpService;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private OtpService otpService;

    @Autowired
    private RefreshTokenService refreshTokenService;

    @Autowired
    private ForgetPasswordService forgetPasswordService;

    @PostMapping("/register")
    public ResponseEntity<String> register( @RequestBody RegisterRequest request) {
        String response = authService.register(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/verify")
    public ResponseEntity<AuthResponse> verifyEmailByOtp(@RequestBody VerifiyRequest request){
          AuthResponse response = otpService.verifyOtp(request.getEmail(),request.getOtp(),request.getUsage());
          return ResponseEntity.ok(response);
    }

    @PostMapping("/forget-password")
    public ResponseEntity<String> forgetPassword(@RequestBody ForgetPasswordRequest request){
        String response = forgetPasswordService.forgetpassword(request.getEmail());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/reset-password")
    public ResponseEntity<String> resetPassword(@RequestBody AuthRequest request){
        String response = forgetPasswordService.resetPassword(request.getEmail(),request.getPassword());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/refresh")
    public ResponseEntity<?> refresh(
            @CookieValue("refreshToken") String refreshToken) {

        String accessToken =
                authService.refreshAccessToken(refreshToken);

        return ResponseEntity.ok(accessToken);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login( @RequestBody AuthRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout(
            @CookieValue("refreshToken") String refreshToken,
            HttpServletResponse response) {

        refreshTokenService.revoke(refreshToken);

        ResponseCookie cookie = ResponseCookie
                .from("refreshToken", "")
                .httpOnly(true)
                .path("/api/auth/refresh")
                .maxAge(0)
                .build();

        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());

        return ResponseEntity.ok("Logged out");
    }
}

