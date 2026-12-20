
package com.saathi.app.service;

import com.saathi.app.entity.ReminderSchedule;
import com.saathi.app.repository.ReminderScheduleRepository;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.ZoneId;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Component
public class ReminderScheduler {

    private static final Logger logger =
            LoggerFactory.getLogger(ReminderScheduler.class);

    private static final ZoneId SAATHI_ZONE =
            ZoneId.of("Asia/Kolkata");

    private static final int REMINDER_WINDOW_MINUTES = 2;

    private final ReminderScheduleRepository scheduleRepository;
    private final ReminderTrackingService trackingService;

    public ReminderScheduler(
            ReminderScheduleRepository scheduleRepository,
            ReminderTrackingService trackingService) {

        this.scheduleRepository = scheduleRepository;
        this.trackingService = trackingService;
    }

    @Scheduled(fixedDelay = 30000)
    @Transactional
    public void checkScheduledReminders() {

        LocalDateTime now = LocalDateTime.now(SAATHI_ZONE);
        LocalDate today = now.toLocalDate();
        LocalTime currentTime = now.toLocalTime();

        List<ReminderSchedule> schedules =
                scheduleRepository.findByEnabledTrue();

        Set<String> triggeredKeys = new HashSet<>();

        for (ReminderSchedule schedule : schedules) {

            if (today.equals(schedule.getLastTriggeredDate())) {
                triggeredKeys.add(getScheduleKey(schedule));
            }
        }

        for (ReminderSchedule schedule : schedules) {

            try {

                // One-time reminder must only run on its selected date.
                LocalDate reminderDate = schedule.getReminderDate();

                if (reminderDate != null &&
                        !today.equals(reminderDate)) {
                    continue;
                }

                // Already triggered today.
                if (today.equals(schedule.getLastTriggeredDate())) {
                    continue;
                }

                String scheduleKey = getScheduleKey(schedule);

                // Prevent duplicate recurring schedules from firing.
                if (triggeredKeys.contains(scheduleKey)) {
                    if (reminderDate == null) {
                        schedule.setLastTriggeredDate(today);
                        scheduleRepository.save(schedule);
                    }
                    continue;
                }

                LocalTime reminderTime = schedule.getReminderTime();

                LocalTime latestAllowedTime =
                        reminderTime.plusMinutes(
                                REMINDER_WINDOW_MINUTES);

                if (currentTime.isBefore(reminderTime)) {
                    continue;
                }

                if (currentTime.isAfter(latestAllowedTime)) {
                    continue;
                }

                String message = "It is time for your "
                        + schedule.getTitle() + ".";

                boolean saved = trackingService.sendAndTrack(
                        schedule.getUser().getId(),
                        schedule.getCategory(),
                        schedule.getTitle(),
                        message,
                        "/html_files/dashboard.html"
                );

                if (saved) {

                    schedule.setLastTriggeredDate(today);

                    // Disable one-time reminders after successful delivery.
                    if (reminderDate != null) {
                        schedule.setEnabled(false);
                    }

                    scheduleRepository.save(schedule);
                    triggeredKeys.add(scheduleKey);

                    logger.info(
                            "Reminder triggered: {} for user {} at {}",
                            schedule.getTitle(),
                            schedule.getUser().getId(),
                            currentTime
                    );
                }

            } catch (Exception error) {

                logger.error(
                        "Unable to process reminder: {}",
                        schedule.getTitle(),
                        error
                );
            }
        }

        trackingService.processOverdueReminders();
    }

    private String getScheduleKey(ReminderSchedule schedule) {

        return schedule.getUser().getId()
                + "|"
                + schedule.getCategory().trim().toLowerCase()
                + "|"
                + schedule.getTitle().trim().toLowerCase()
                + "|"
                + schedule.getReminderTime()
                + "|"
                + schedule.getReminderDate();
    }
}
