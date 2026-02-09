package com.example.authapp.config;

import com.example.authapp.exception.ResourceNotFoundException;
import com.example.authapp.exception.TokenExpiredException;
import com.example.authapp.exception.TokenReuseException;
import com.example.authapp.model.RefreshToken;
import com.example.authapp.model.User;
import com.example.authapp.repository.RefreshTokenRepository;
import com.example.authapp.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RefreshTokenService {

    @Autowired
    private final RefreshTokenRepository refreshTokenRepository;

    @Autowired
    private UserRepository userRepository;

    @Value("${refresh-token-expiration}")
    private long refreshTokenDuration;

    public RefreshToken createRefreshToken(User user) {

        RefreshToken token = RefreshToken.builder()
                .token(UUID.randomUUID().toString())
                .userId(user.getId())
                .expiryDate(
                        Instant.now().plus(refreshTokenDuration, ChronoUnit.DAYS)
                )
                .revoked(false)
                .build();

        return refreshTokenRepository.save(token);
    }

    public User validateRefreshToken(String tokenValue) {

        RefreshToken token = refreshTokenRepository
                .findByToken(tokenValue)
                .orElseThrow(() ->
                        new TokenExpiredException("Invalid refresh token"));

        if (token.isRevoked()) {
            throw new TokenReuseException("Refresh token reused");
        }

        if (token.getExpiryDate().isBefore(Instant.now())) {
            throw new TokenExpiredException("Refresh token expired");
        }

        return userRepository.findById(token.getUserId())
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }

    public void revoke(String tokenValue) {

        RefreshToken token = refreshTokenRepository
                .findByToken(tokenValue)
                .orElseThrow();

        token.setRevoked(true);
        refreshTokenRepository.save(token);
    }
}

