
package com.saathi.app.Controller;

import com.saathi.app.dto.RegisterRequest;
import com.saathi.app.entity.User;
import com.saathi.app.entity.AccountType;
import com.saathi.app.entity.ConnectionStatus;
import com.saathi.app.service.UserService;
import com.saathi.app.service.CaregiverConnectionService;
import com.saathi.app.repository.UserRepository;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;
import java.util.List;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final UserService userService;
    private final UserRepository userRepository;
    private final CaregiverConnectionService connectionService;
    private final BCryptPasswordEncoder passwordEncoder;

    public AuthController(
            UserService userService,
            UserRepository userRepository,
            CaregiverConnectionService connectionService) {

        this.userService = userService;
        this.userRepository = userRepository;
        this.connectionService = connectionService;
        this.passwordEncoder = new BCryptPasswordEncoder();
    }

    // =====================================
    // REGISTRATION
    // =====================================

    @PostMapping("/register")
    public ResponseEntity<?> register(
            @Valid @RequestBody RegisterRequest request) {

        try {
            User user = userService.registerUser(request);

            return ResponseEntity.status(HttpStatus.CREATED).body(
                Map.of(
                    "success", true,
                    "message", "Registration successful!",
                    "userId", user.getId(),
                    "fullName", user.getFullName(),
                    "email", user.getEmail(),
                    "accountType", user.getAccountType().name()
                )
            );

        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(
                Map.of(
                    "success", false,
                    "message", ex.getMessage()
                )
            );
        }
    }

    // =====================================
    // LOGIN
    // =====================================

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @RequestBody Map<String, String> request) {

        String email = request.get("email");
        String password = request.get("password");

        if (email == null || email.isBlank()
                || password == null || password.isBlank()) {

            return ResponseEntity.badRequest().body(
                Map.of(
                    "success", false,
                    "message", "Email and password are required."
                )
            );
        }

        Optional<User> optionalUser =
                userRepository.findByEmail(
                    email.trim().toLowerCase()
                );

        if (optionalUser.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                Map.of(
                    "success", false,
                    "message", "Invalid email or password."
                )
            );
        }

        User user = optionalUser.get();

        if (!passwordEncoder.matches(password, user.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(
                Map.of(
                    "success", false,
                    "message", "Invalid email or password."
                )
            );
        }

        // Default values for non-caregiver accounts
        String connectionStatus = "NOT_APPLICABLE";
        List<Map<String, Object>> connections = List.of();

        // Check actual caregiver approval status
        if (user.getAccountType() == AccountType.CAREGIVER) {

            connections = connectionService.getCaregiverConnections(
                user.getId()
            );

            boolean hasApproved = connections.stream()
                .anyMatch(connection ->
                    ConnectionStatus.APPROVED.name().equals(
                        connection.get("status")
                    )
                );

            boolean hasPending = connections.stream()
                .anyMatch(connection ->
                    ConnectionStatus.PENDING.name().equals(
                        connection.get("status")
                    )
                );

            boolean hasRejected = connections.stream()
                .anyMatch(connection ->
                    ConnectionStatus.REJECTED.name().equals(
                        connection.get("status")
                    )
                );

            if (hasApproved) {
                connectionStatus = "APPROVED";
            } else if (hasPending) {
                connectionStatus = "PENDING";
            } else if (hasRejected) {
                connectionStatus = "REJECTED";
            } else {
                connectionStatus = "NOT_REQUESTED";
            }
        }

        return ResponseEntity.ok(
            Map.of(
                "success", true,
                "message", "Login successful!",
                "userId", user.getId(),
                "fullName", user.getFullName(),
                "email", user.getEmail(),
                "accountType", user.getAccountType().name(),
                "setupCompleted", user.isSetupCompleted(),
                "connectionStatus", connectionStatus,
                "assistantLanguage", user.getAssistantLanguage(),
                "connections", connections
                
            )
        );
    }
}
