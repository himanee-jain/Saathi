
package com.saathi.app.service;

import com.saathi.app.entity.CaregiverConnection;
import com.saathi.app.entity.ConnectionStatus;
import com.saathi.app.entity.ReminderEvent;
import com.saathi.app.entity.User;
import com.saathi.app.repository.CaregiverConnectionRepository;
import com.saathi.app.repository.ReminderEventRepository;
import com.saathi.app.repository.UserRepository;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReminderTrackingService {

    private static final Logger logger =
            LoggerFactory.getLogger(ReminderTrackingService.class);

    private final ReminderEventRepository eventRepository;
    private final CaregiverConnectionRepository connectionRepository;
    private final PushNotificationService pushNotificationService;
    private final NotificationService notificationService;
    private final UserRepository userRepository;

    public ReminderTrackingService(
        ReminderEventRepository eventRepository,
        CaregiverConnectionRepository connectionRepository,
        PushNotificationService pushNotificationService,
        UserRepository userRepository,
        NotificationService notificationService) {

    this.eventRepository = eventRepository;
    this.connectionRepository = connectionRepository;
    this.pushNotificationService = pushNotificationService;
    this.userRepository = userRepository;
    this.notificationService = notificationService;
}

    // Save the reminder event first.
    // Push delivery is attempted separately so the dashboard
    // can still retrieve and speak the reminder.
    @Transactional
public boolean sendAndTrack(
        Long userId,
        String category,
        String title,
        String message,
        String url) {

    User user = userRepository.findById(userId)
            .orElseThrow(() ->
                    new IllegalArgumentException("User not found."));

    // 1. Save the reminder event.
    ReminderEvent event =
            recordSentReminder(user, category, title, message);

    // 2. Save its notification history entry.
    notificationService.create(
            userId,
            "REMINDER",
            title,
            message,
            event.getId(),
            false
    );

    // 3. Attempt push delivery.
    try {
        pushNotificationService.sendToUser(
                userId, title, message, url);
    } catch (Exception error) {
        logger.warn(
                "Push notification failed for user {}. Reminder is saved.",
                userId,
                error
        );
    }

    return true;
}

    @Transactional
    public ReminderEvent recordSentReminder(
            User user,
            String category,
            String title,
            String message) {

        ReminderEvent event = new ReminderEvent(
                user,
                category,
                title,
                message,
                LocalDateTime.now()
        );

        return eventRepository.save(event);
    }

    @Transactional
    public void acknowledge(Long eventId, Long userId) {

        ReminderEvent event = eventRepository.findById(eventId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Reminder not found."));

        if (!event.getUser().getId().equals(userId)) {
            throw new IllegalArgumentException(
                    "You cannot acknowledge another user's reminder.");
        }

        if (!"PENDING".equals(event.getStatus())) {
            throw new IllegalArgumentException(
                    "This reminder is no longer pending.");
        }

        event.setStatus("ACKNOWLEDGED");
        eventRepository.save(event);
    }

    @Transactional
    public void processOverdueReminders() {

        LocalDateTime now = LocalDateTime.now();

        List<ReminderEvent> dueEvents =
                eventRepository.findByStatusAndNextFollowUpAtLessThanEqual(
                        "PENDING", now);

        for (ReminderEvent event : dueEvents) {

            List<CaregiverConnection> connections =
                    connectionRepository.findByElderAndStatus(
                            event.getUser(),
                            ConnectionStatus.APPROVED
                    );

            boolean sentToCaregiver = false;

            for (CaregiverConnection connection : connections) {

                try {
                    boolean sent = pushNotificationService.sendToUser(
                            connection.getCaregiver().getId(),
                            "Saathi Care Alert",
                            event.getUser().getFullName()
                                    + " has not acknowledged: "
                                    + event.getTitle(),
                            "/dashboard.html"
                    );

                    if (sent) {
                        sentToCaregiver = true;
                    }

                } catch (Exception error) {
                    logger.warn(
                            "Caregiver notification failed for reminder {}",
                            event.getId(),
                            error
                    );
                }
            }

            // Retry after 20 minutes instead of retrying every
            // scheduler run when no caregiver notification succeeds.
            if (!sentToCaregiver) {
                event.setNextFollowUpAt(now.plusMinutes(20));
                eventRepository.save(event);
                continue;
            }

            int count = event.getFollowUpCount() + 1;
            event.setFollowUpCount(count);

            if (count >= 3) {
                // First caregiver alert + two follow-ups.
                event.setStatus("ESCALATED");
            } else {
                event.setNextFollowUpAt(now.plusMinutes(20));
            }

            eventRepository.save(event);
        }
    }

    public List<ReminderEvent> getPendingReminders(Long userId) {

    return eventRepository
            .findByUserIdAndStatusOrderByCreatedAtDesc(
                    userId,
                    "PENDING"
            );
}
}
