
package com.saathi.app.Controller;

import com.saathi.app.dto.PersonalSetupRequest;
import com.saathi.app.entity.PersonalSetup;
import com.saathi.app.entity.User;
import com.saathi.app.service.PersonalSetupService;
import com.saathi.app.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/personal-setup")
@CrossOrigin(origins = "*")
public class PersonalSetupController {

    private final PersonalSetupService personalSetupService;
    private final UserRepository userRepository;

    public PersonalSetupController(
            PersonalSetupService personalSetupService,
            UserRepository userRepository) {

        this.personalSetupService = personalSetupService;
        this.userRepository = userRepository;
    }

    // Save Personal Setup
    @PostMapping("/save")
    public ResponseEntity<?> saveSetup(
            @RequestBody PersonalSetupRequest request) {

        try {

            PersonalSetup setup =
                    personalSetupService.saveSetup(request);

            return ResponseEntity.status(HttpStatus.CREATED).body(
                    Map.of(
                            "success", true,
                            "message", "Personal setup saved successfully.",
                            "setupId", setup.getId()
                    )
            );

        } catch (IllegalArgumentException exception) {

            return ResponseEntity.badRequest().body(
                    Map.of(
                            "success", false,
                            "message", exception.getMessage()
                    )
            );
        }
    }

    // Check Personal Setup completion status
    @GetMapping("/status/{userId}")
    public ResponseEntity<?> getSetupStatus(
            @PathVariable Long userId) {

        return userRepository.findById(userId)
                .map(user -> ResponseEntity.ok(
                        Map.of(
                                "success", true,
                                "userId", user.getId(),
                                "fullName", user.getFullName(),
                                "setupCompleted", user.isSetupCompleted()
                        )
                ))
                .orElseGet(() -> ResponseEntity.status(
                        HttpStatus.NOT_FOUND
                ).body(
                        Map.of(
                                "success", false,
                                "message", "User not found."
                        )
                ));
    }
}
