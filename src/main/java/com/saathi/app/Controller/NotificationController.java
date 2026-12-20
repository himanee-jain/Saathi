
package com.saathi.app.Controller;

import com.saathi.app.entity.Notification;
import com.saathi.app.service.NotificationService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "*")
public class NotificationController {

    private final NotificationService notificationService;

    public NotificationController(
            NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    // Get complete notification history
    @GetMapping("/{userId}")
    public ResponseEntity<?> getAll(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                notificationService.getAll(userId)
                        .stream()
                        .map(this::toResponse)
                        .toList()
        );
    }

    // Get unread notifications
    @GetMapping("/unread/{userId}")
    public ResponseEntity<?> getUnread(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                notificationService.getUnread(userId)
                        .stream()
                        .map(this::toResponse)
                        .toList()
        );
    }

    // Get unread notification count
    @GetMapping("/count/{userId}")
    public ResponseEntity<?> getUnreadCount(
            @PathVariable Long userId) {

        return ResponseEntity.ok(
                Map.of(
                        "success", true,
                        "count", notificationService.getUnreadCount(userId)
                )
        );
    }

    // Mark one notification as read
    @PutMapping("/read/{notificationId}/{userId}")
    public ResponseEntity<?> markAsRead(
            @PathVariable Long notificationId,
            @PathVariable Long userId) {

        notificationService.markAsRead(notificationId, userId);

        return ResponseEntity.ok(
                Map.of("success", true, "message", "Notification marked as read.")
        );
    }

    // Mark all notifications as read
    @PutMapping("/read-all/{userId}")
    public ResponseEntity<?> markAllAsRead(
            @PathVariable Long userId) {

        notificationService.markAllAsRead(userId);

        return ResponseEntity.ok(
                Map.of("success", true, "message", "All notifications marked as read.")
        );
    }

    private Map<String, Object> toResponse(Notification notification) {

        return Map.of(
                "id", notification.getId(),
                "type", notification.getType(),
                "title", notification.getTitle(),
                "message", notification.getMessage(),
                "relatedId", notification.getRelatedId() == null
                        ? 0L : notification.getRelatedId(),
                "actionRequired", notification.isActionRequired(),
                "read", notification.isRead(),
                "createdAt", notification.getCreatedAt().toString()
        );
    }
}
