package com.saathi.app.Controller;

import com.saathi.app.entity.ReminderEvent;
import com.saathi.app.service.ReminderTrackingService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reminders")
@CrossOrigin("*")
public class ReminderController {

    private final ReminderTrackingService trackingService;

    public ReminderController(ReminderTrackingService trackingService) {
        this.trackingService = trackingService;
    }

    @GetMapping("/pending/{userId}")
    public ResponseEntity<?> getPendingReminders(
            @PathVariable Long userId) {

        List<Map<String, Object>> response =
                trackingService.getPendingReminders(userId)
                        .stream()
                        .map(this::toResponse)
                        .toList();

        return ResponseEntity.ok(response);
    }

    @PutMapping("/acknowledge/{eventId}/{userId}")
    public ResponseEntity<?> acknowledgeReminder(
            @PathVariable Long eventId,
            @PathVariable Long userId) {

        try {
            trackingService.acknowledge(eventId, userId);

            return ResponseEntity.ok(
                    Map.of("message", "Reminder acknowledged successfully.")
            );

        } catch (IllegalArgumentException exception) {
            return ResponseEntity.badRequest().body(
                    Map.of("error", exception.getMessage())
            );
        }
    }

    private Map<String, Object> toResponse(ReminderEvent event) {

        Map<String, Object> response = new LinkedHashMap<>();

        response.put("id", event.getId());
        response.put("category", event.getCategory());
        response.put("title", event.getTitle());
        response.put("message", event.getMessage());
        response.put("createdAt", event.getCreatedAt());
        response.put("status", event.getStatus());

        return response;
    }
}