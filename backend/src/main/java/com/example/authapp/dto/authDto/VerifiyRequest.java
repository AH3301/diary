package com.example.authapp.dto.authDto;

import com.example.authapp.model.Otp_Usage;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VerifiyRequest {

    private String otp;
    private Otp_Usage usage;
    private String email;
}
