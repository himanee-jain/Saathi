package com.saathi.app.service;

import com.saathi.app.entity.Appointment;
import com.saathi.app.repository.AppointmentRepository;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AppointmentReminderScheduler {

    private static final Logger logger =
            LoggerFactory.getLogger(AppointmentReminderScheduler.class);

    private final AppointmentRepository appointmentRepository;
    private final ReminderTrackingService trackingService;

    public AppointmentReminderScheduler(
            AppointmentRepository appointmentRepository,
            ReminderTrackingService trackingService) {

        this.appointmentRepository = appointmentRepository;
        this.trackingService = trackingService;
    }

@Scheduled(fixedDelay = 30000)
    @Transactional
    public void checkAppointmentReminders() {

LocalDateTime now = LocalDateTime.now(
        java.time.ZoneId.of("Asia/Kolkata")
);
        List<Appointment> appointments =
                appointmentRepository
                        .findByReminderEnabledTrueAndReminderSentFalseAndCompletedFalse();

        for (Appointment appointment : appointments) {

            LocalDateTime appointmentDateTime =
                    LocalDateTime.of(
                            appointment.getAppointmentDate(),
                            appointment.getAppointmentTime()
                    );

            LocalDateTime reminderTime =
                    appointmentDateTime.minusMinutes(
                            appointment.getReminderMinutesBefore()
                    );

            if (!now.isBefore(reminderTime)
                    && now.isBefore(appointmentDateTime)) {

                boolean sent = trackingService.sendAndTrack(
                        appointment.getUser().getId(),
                        "APPOINTMENT",
                        "Appointment Reminder",
                        "Your appointment '"
                                + appointment.getTitle()
                                + "' is coming up.",
                        "/dashboard.html"
                );

                if (sent) {
                    appointment.setReminderSent(true);

                    logger.info(
                            "Appointment reminder tracked for ID: {}",
                            appointment.getId()
                    );
                }
            }
        }
    }
}