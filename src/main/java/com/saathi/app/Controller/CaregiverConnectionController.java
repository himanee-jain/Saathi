
package com.saathi.app.Controller;

import com.saathi.app.entity.CaregiverConnection;
import com.saathi.app.service.CaregiverConnectionService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/caregiver")
@CrossOrigin(origins = "*")
public class CaregiverConnectionController {

    private final CaregiverConnectionService connectionService;

    public CaregiverConnectionController(
            CaregiverConnectionService connectionService) {
        this.connectionService = connectionService;
    }

    // ==========================================
    // 1. SEND CAREGIVER REQUEST
    // ==========================================

    @PostMapping("/request")
    public ResponseEntity<?> createRequest(
            @RequestBody Map<String, String> request) {

        try {
            String caregiverIdValue = request.get("caregiverId");

            if (caregiverIdValue == null || caregiverIdValue.isBlank()) {
                return ResponseEntity.badRequest().body(
                    Map.of(
                        "success", false,
                        "message", "Caregiver ID is required."
                    )
                );
            }

            Long caregiverId = Long.parseLong(caregiverIdValue);

            CaregiverConnection connection =
                    connectionService.createRequest(
                        caregiverId,
                        request.get("elderName"),
                        request.get("elderEmail"),
                        request.get("elderMobile"),
                        request.get("relationship")
                    );

            return ResponseEntity.status(HttpStatus.CREATED).body(
                Map.of(
                    "success", true,
                    "message", "Connection request sent. Waiting for elder approval.",
                    "requestId", connection.getId(),
                    "status", connection.getStatus().name()
                )
            );

        } catch (NumberFormatException ex) {
            return ResponseEntity.badRequest().body(
                Map.of(
                    "success", false,
                    "message", "Invalid caregiver ID."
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

    // ==========================================
    // 2. ELDER APPROVES OR REJECTS REQUEST
    // ==========================================

    @PostMapping("/respond")
    public ResponseEntity<?> respondToRequest(
            @RequestBody Map<String, Object> request) {

        try {
            Long requestId = Long.valueOf(
                request.get("requestId").toString()
            );

            Long elderId = Long.valueOf(
                request.get("elderId").toString()
            );

            boolean approved = Boolean.parseBoolean(
                request.get("approved").toString()
            );

            CaregiverConnection connection =
                    connectionService.respondToRequest(
                        requestId,
                        elderId,
                        approved
                    );

            return ResponseEntity.ok(
                Map.of(
                    "success", true,
                    "message", approved
                        ? "Caregiver request approved."
                        : "Caregiver request rejected.",
                    "status", connection.getStatus().name()
                )
            );

        } catch (Exception ex) {
            return ResponseEntity.badRequest().body(
                Map.of(
                    "success", false,
                    "message", ex.getMessage() == null
                        ? "Unable to process request."
                        : ex.getMessage()
                )
            );
        }
    }

    // ==========================================
    // 3. ELDER VIEWS PENDING REQUESTS
    // ==========================================

    @GetMapping("/pending/{elderId}")
    public ResponseEntity<?> getPendingRequests(
            @PathVariable Long elderId) {

        try {
            var requests =
                    connectionService.getPendingRequests(elderId);

            var response = requests.stream()
                    .map(connection -> Map.of(
                        "requestId", connection.getId(),
                        "caregiverName",
                            connection.getCaregiver().getFullName(),
                        "caregiverEmail",
                            connection.getCaregiver().getEmail(),
                        "relationship",
                            connection.getRelationship(),
                        "status",
                            connection.getStatus().name(),
                        "requestedAt",
                            connection.getRequestedAt().toString()
                    ))
                    .toList();

            return ResponseEntity.ok(
                Map.of(
                    "success", true,
                    "requests", response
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

    // ==========================================
    // 4. CAREGIVER CHECKS CONNECTION STATUS
    // ==========================================

    @GetMapping("/status/{caregiverId}")
    public ResponseEntity<?> getCaregiverStatus(
            @PathVariable Long caregiverId) {

        try {
            var connections =
                    connectionService.getCaregiverConnections(caregiverId);

            return ResponseEntity.ok(
                Map.of(
                    "success", true,
                    "connections", connections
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

    // ==========================================
    // 5. ELDER / INDIVIDUAL VIEWS APPROVED CAREGIVERS
    // ==========================================

    @GetMapping("/approved/{elderId}")
    public ResponseEntity<?> getApprovedCaregivers(
            @PathVariable Long elderId) {

        try {
            var connections = connectionService.getApprovedCaregivers(elderId);

            var response = connections.stream()
                    .map(connection -> Map.of(
                        "requestId", connection.getId(),
                        "caregiverName",
                            connection.getCaregiver().getFullName(),
                        "caregiverEmail",
                            connection.getCaregiver().getEmail(),
                        "relationship",
                            connection.getRelationship(),
                        "status",
                            connection.getStatus().name()
                    ))
                    .toList();

            return ResponseEntity.ok(
                Map.of(
                    "success", true,
                    "caregivers", response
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
}
