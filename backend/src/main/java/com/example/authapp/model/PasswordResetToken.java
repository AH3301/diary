package com.example.authapp.model;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document(collection = "password_reset_tokens")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PasswordResetToken {

    @Id
    private String id;

    private String token;

    private String userId;

    /*
     Short expiry for security (10–15 minutes)
    */
    private Instant expiryDate;

    /*
     WHY used flag ?
     ---------------
     - Prevents token reuse
     - Enterprise security rule
    */
    private boolean used = false;
}
