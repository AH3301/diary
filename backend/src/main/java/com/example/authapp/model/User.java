package com.example.authapp.model;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotNull;
import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Document(collection = "users")
public class User {
    @Id
    private String id;

    @NotNull(message = "Username is required")
    private String username;

    private String email;

    @NotNull(message = "password is required")
    private String password;

    private boolean emailVerified = false;

    private List<String> roles;

    private boolean enabled = true;
}

