
package com.saathi.app.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

import com.saathi.app.entity.Appointment;

public class AppointmentResponse {

    private Long appointmentId;
    private Long userId;
    private String title;
    private String description;
    private String location;
    private LocalDate appointmentDate;
    private LocalTime appointmentTime;
    private int reminderMinutesBefore;
    private boolean reminderEnabled;
    private boolean completed;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public AppointmentResponse(Appointment appointment) {

        this.appointmentId = appointment.getId();
        this.userId = appointment.getUser().getId();
        this.title = appointment.getTitle();
        this.description = appointment.getDescription();
        this.location = appointment.getLocation();
        this.appointmentDate = appointment.getAppointmentDate();
        this.appointmentTime = appointment.getAppointmentTime();
        this.reminderMinutesBefore =
                appointment.getReminderMinutesBefore();
        this.reminderEnabled = appointment.isReminderEnabled();
        this.completed = appointment.isCompleted();
        this.createdAt = appointment.getCreatedAt();
        this.updatedAt = appointment.getUpdatedAt();
    }

    public Long getAppointmentId() {
        return appointmentId;
    }

    public Long getUserId() {
        return userId;
    }

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public String getLocation() {
        return location;
    }

    public LocalDate getAppointmentDate() {
        return appointmentDate;
    }

    public LocalTime getAppointmentTime() {
        return appointmentTime;
    }

    public int getReminderMinutesBefore() {
        return reminderMinutesBefore;
    }

    public boolean isReminderEnabled() {
        return reminderEnabled;
    }

    public boolean isCompleted() {
        return completed;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}
