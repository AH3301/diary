package com.example.authapp.dto.authDto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class  RegisterRequest {

    @NotNull(message = "Username is required")
    private String username;

    @Email(message = "Invalid email format")
    @NotNull(message = "Email is required")
    private String email;

    @NotNull(message = "password is required")
    private String password;
}
