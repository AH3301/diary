package com.example.authapp.service;

import com.example.authapp.dto.authDto.AuthResponse;
import com.example.authapp.exception.ResourceNotFoundException;
import com.example.authapp.model.Otp;
import com.example.authapp.model.Otp_Usage;
import com.example.authapp.model.User;
import com.example.authapp.repository.OtpRepository;
import com.example.authapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class ForgetPasswordService {

    @Autowired
    private OtpService otpService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private OtpRepository otpRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public String forgetpassword(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(()-> new ResourceNotFoundException("User not found"));

        String otp = otpService.generateOtp();
        otpService.saveOrUpdateOtp(user.getEmail(),otp,Otp_Usage.FORGET_PASSWORD);
        return "Verification purpose OTP is send to Your Email  " + otp;
    }

    public String resetPassword(String email, String password) {
        Otp otpEntity =otpRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("OTP not found"));

        if(!otpEntity.isVerified()){
            throw new RuntimeException("Otp not Verified");
        }

        User user = userRepository.findByEmail(email)
                .orElseThrow(()-> new ResourceNotFoundException("User not found"));

        user.setPassword(passwordEncoder.encode(password));
        userRepository.save(user);
        otpRepository.deleteByEmail(email);
        return "Password has been Changed Successfully!";
    }
}
