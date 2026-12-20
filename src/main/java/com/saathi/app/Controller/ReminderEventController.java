
package com.saathi.app.Controller;

import com.saathi.app.dto.ReminderAcknowledgeRequest;
import com.saathi.app.entity.ReminderEvent;
import com.saathi.app.service.ReminderTrackingService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reminders/events")
@CrossOrigin("*")
public class ReminderEventController {

    private final ReminderTrackingService trackingService;

    public ReminderEventController(
            ReminderTrackingService trackingService) {
        this.trackingService = trackingService;
    }

    @GetMapping("/pending/{userId}")
    public ResponseEntity<?> getPending(@PathVariable Long userId) {
        List<ReminderEvent> events =
                trackingService.getPendingReminders(userId);

        return ResponseEntity.ok(events.stream().map(event ->
                Map.of(
                        "id", event.getId(),
                        "category", event.getCategory(),
                        "title", event.getTitle(),
                        "message", event.getMessage(),
                        "createdAt", event.getCreatedAt(),
                        "status", event.getStatus()
                )
        ).toList());
    }

    @PostMapping("/{eventId}/acknowledge")
    public ResponseEntity<?> acknowledge(
            @PathVariable Long eventId,
            @RequestBody ReminderAcknowledgeRequest request) {
        try {
            trackingService.acknowledge(eventId, request.getUserId());

            return ResponseEntity.ok(
                    Map.of("success", true,
                           "message", "Reminder acknowledged."));
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(
                    Map.of("success", false, "message", ex.getMessage()));
        }
    }
}
