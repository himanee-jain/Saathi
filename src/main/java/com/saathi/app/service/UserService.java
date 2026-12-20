
package com.saathi.app.service;

import com.saathi.app.dto.RegisterRequest;
import com.saathi.app.entity.AccountType;
import com.saathi.app.entity.User;
import com.saathi.app.repository.UserRepository;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Locale;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    @Transactional
    public User registerUser(RegisterRequest request) {

        // Check consent
        if (!Boolean.TRUE.equals(request.getTermsConsent())) {
            throw new IllegalArgumentException(
                "You must accept the Terms and Conditions."
            );
        }

        if (!Boolean.TRUE.equals(request.getNotificationConsent())) {
            throw new IllegalArgumentException(
                "Notification consent is required."
            );
        }

        // Normalize email
        String email = request.getEmail()
                .trim()
                .toLowerCase(Locale.ROOT);

        // Check duplicate email
        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException(
                "An account with this email already exists."
            );
        }

        // Convert account type into enum
        AccountType accountType;

        try {
            accountType = AccountType.valueOf(
                request.getAccountType()
                    .trim()
                    .toUpperCase(Locale.ROOT)
            );
        } catch (IllegalArgumentException ex) {
            throw new IllegalArgumentException(
                "Invalid account type selected."
            );
        }

        // Hash password
        String hashedPassword =
                passwordEncoder.encode(request.getPassword());

        // Create user
        User user = new User(
            request.getFullName().trim(),
            email,
            request.getMobile().trim(),
            request.getDateOfBirth(),
            request.getGender().trim(),
            accountType,
            request.getAssistantLanguage().trim(),
            hashedPassword,
            true,
            true
        );

        // Save user in MySQL
        return userRepository.save(user);
    }
}
