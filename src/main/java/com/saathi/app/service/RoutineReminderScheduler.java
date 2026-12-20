
package com.saathi.app.service;

import com.saathi.app.entity.ReminderSchedule;
import com.saathi.app.repository.ReminderScheduleRepository;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Service
public class RoutineReminderScheduler {

    private final ReminderScheduleRepository scheduleRepository;
    private final PushNotificationService pushNotificationService;
    private final ReminderTrackingService trackingService;

    public RoutineReminderScheduler(
            ReminderScheduleRepository scheduleRepository,
            PushNotificationService pushNotificationService,
            ReminderTrackingService trackingService) {

        this.scheduleRepository = scheduleRepository;
        this.pushNotificationService = pushNotificationService;
        this.trackingService = trackingService;
    }

    @Scheduled(fixedRate = 60000)
    @Transactional
    public void checkRoutineReminders() {

        LocalDate today = LocalDate.now();
        LocalTime now = LocalTime.now();

        List<ReminderSchedule> schedules =
                scheduleRepository.findByEnabledTrue();

        for (ReminderSchedule schedule : schedules) {

            if (today.equals(schedule.getLastTriggeredDate())) {
                continue;
            }

            if (now.isBefore(schedule.getReminderTime())) {
                continue;
            }

            boolean sent = pushNotificationService.sendToUser(
                    schedule.getUser().getId(),
                    schedule.getTitle(),
                    "It's time for " + schedule.getTitle() + ".",
                    "/dashboard.html"
            );

            if (sent) {
                trackingService.recordSentReminder(
                        schedule.getUser(),
                        schedule.getCategory(),
                        schedule.getTitle(),
                        "It's time for " + schedule.getTitle() + "."
                );

                schedule.setLastTriggeredDate(today);
                scheduleRepository.save(schedule);
            }
        }
    }
}
