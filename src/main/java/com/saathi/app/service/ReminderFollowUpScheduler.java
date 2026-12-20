
package com.saathi.app.service;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

@Service
public class ReminderFollowUpScheduler {

    private final ReminderTrackingService trackingService;

    public ReminderFollowUpScheduler(
            ReminderTrackingService trackingService) {
        this.trackingService = trackingService;
    }

    @Scheduled(fixedRate = 60000)
    public void checkForUnacknowledgedReminders() {
        trackingService.processOverdueReminders();
    }
}
