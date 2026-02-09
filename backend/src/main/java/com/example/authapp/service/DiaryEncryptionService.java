package com.example.authapp.service;

import com.example.authapp.config.AESGCMCryptoService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
public class DiaryEncryptionService {

    private final AESGCMCryptoService cryptoService;
    private final String base64AesKey;

    public DiaryEncryptionService(
            AESGCMCryptoService cryptoService,
            @Value("${security.encryption.aes-key}") String base64AesKey
    ) {
        this.cryptoService = cryptoService;
        this.base64AesKey = base64AesKey;
    }

    // PUBLIC API

    public String encryptDiary(String diaryText, String userId) {
        return cryptoService.encrypt(
                diaryText,
                base64AesKey,
                buildAAD(userId)
        );
    }

    public String decryptDiary(String encryptedDiaryText, String userId) {
        return cryptoService.decrypt(
                encryptedDiaryText,
                base64AesKey,
                buildAAD(userId)
        );
    }

    // AAD BINDING

    private String buildAAD(String userId) {
        return "DIARY::USER::" + userId;
    }
}
