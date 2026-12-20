
package com.saathi.app.service;

import com.saathi.app.dto.AppointmentRequest;
import com.saathi.app.entity.Appointment;
import com.saathi.app.entity.User;
import com.saathi.app.repository.AppointmentRepository;
import com.saathi.app.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final UserRepository userRepository;

    public AppointmentService(
            AppointmentRepository appointmentRepository,
            UserRepository userRepository) {

        this.appointmentRepository = appointmentRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
public List<Appointment> getAppointments(Long userId) {
    return getAppointmentsByUser(userId);
}

    // ADD APPOINTMENT
    public Appointment addAppointment(AppointmentRequest request) {

        validateRequest(request);

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));

        validateDateAndTime(
                request.getAppointmentDate(),
                request.getAppointmentTime()
        );

        int reminderMinutes =
                request.getReminderMinutesBefore() == null
                        ? 15
                        : request.getReminderMinutesBefore();

        boolean reminderEnabled =
                request.getReminderEnabled() == null
                        || request.getReminderEnabled();

        Appointment appointment = new Appointment(
                user,
                request.getTitle().trim(),
                clean(request.getDescription()),
                clean(request.getLocation()),
                request.getAppointmentDate(),
                request.getAppointmentTime(),
                reminderMinutes,
                reminderEnabled
        );

        return appointmentRepository.save(appointment);
    }

    // GET ALL APPOINTMENTS FOR A USER
    @Transactional(readOnly = true)
    public List<Appointment> getAppointmentsByUser(Long userId) {

        User user = findUser(userId);

        return appointmentRepository
                .findByUserOrderByAppointmentDateAscAppointmentTimeAsc(user);
    }

    // GET UPCOMING INCOMPLETE APPOINTMENTS
    @Transactional(readOnly = true)
    public List<Appointment> getUpcomingAppointments(Long userId) {

        User user = findUser(userId);

        return appointmentRepository
                .findByUserAndCompletedFalseOrderByAppointmentDateAscAppointmentTimeAsc(user);
    }

    // UPDATE APPOINTMENT
    public Appointment updateAppointment(
            Long appointmentId,
            AppointmentRequest request) {

        validateRequest(request);

        User user = findUser(request.getUserId());

        Appointment appointment = appointmentRepository
                .findByIdAndUser(appointmentId, user)
                .orElseThrow(() ->
                        new IllegalArgumentException("Appointment not found"));

        validateDateAndTime(
                request.getAppointmentDate(),
                request.getAppointmentTime()
        );

        int reminderMinutes =
                request.getReminderMinutesBefore() == null
                        ? 15
                        : request.getReminderMinutesBefore();

        boolean reminderEnabled =
                request.getReminderEnabled() == null
                        || request.getReminderEnabled();

        appointment.setTitle(request.getTitle().trim());
        appointment.setDescription(clean(request.getDescription()));
        appointment.setLocation(clean(request.getLocation()));
        appointment.setAppointmentDate(request.getAppointmentDate());
        appointment.setAppointmentTime(request.getAppointmentTime());
        appointment.setReminderMinutesBefore(reminderMinutes);
        appointment.setReminderEnabled(reminderEnabled);

        return appointmentRepository.save(appointment);
    }

    // MARK APPOINTMENT AS COMPLETED
    public Appointment markCompleted(Long appointmentId, Long userId) {

        User user = findUser(userId);

        Appointment appointment = appointmentRepository
                .findByIdAndUser(appointmentId, user)
                .orElseThrow(() ->
                        new IllegalArgumentException("Appointment not found"));

        appointment.setCompleted(true);

        return appointmentRepository.save(appointment);
    }

    // DELETE APPOINTMENT
    public void deleteAppointment(Long appointmentId, Long userId) {

        User user = findUser(userId);

        Appointment appointment = appointmentRepository
                .findByIdAndUser(appointmentId, user)
                .orElseThrow(() ->
                        new IllegalArgumentException("Appointment not found"));

        appointmentRepository.delete(appointment);
    }

    // FIND USER
    private User findUser(Long userId) {

        if (userId == null) {
            throw new IllegalArgumentException("User ID is required");
        }

        return userRepository.findById(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found"));
    }

    // VALIDATE REQUEST
    private void validateRequest(AppointmentRequest request) {

        if (request == null) {
            throw new IllegalArgumentException("Appointment data is required");
        }

        if (request.getUserId() == null) {
            throw new IllegalArgumentException("User ID is required");
        }

        if (request.getTitle() == null
                || request.getTitle().trim().isEmpty()) {
            throw new IllegalArgumentException("Appointment title is required");
        }

        if (request.getTitle().trim().length() > 150) {
            throw new IllegalArgumentException(
                    "Appointment title cannot exceed 150 characters");
        }

        if (request.getDescription() != null
                && request.getDescription().length() > 500) {
            throw new IllegalArgumentException(
                    "Notes cannot exceed 500 characters");
        }

        if (request.getLocation() != null
                && request.getLocation().length() > 200) {
            throw new IllegalArgumentException(
                    "Location cannot exceed 200 characters");
        }

        if (request.getAppointmentDate() == null
                || request.getAppointmentTime() == null) {
            throw new IllegalArgumentException(
                    "Appointment date and time are required");
        }

        Integer reminder = request.getReminderMinutesBefore();

        if (reminder != null && (reminder < 0 || reminder > 1440)) {
            throw new IllegalArgumentException(
                    "Reminder must be between 0 and 1440 minutes");
        }
    }

    // VALIDATE APPOINTMENT DATE AND TIME
    private void validateDateAndTime(
            LocalDate date,
            java.time.LocalTime time) {

        if (date.isBefore(LocalDate.now())) {
            throw new IllegalArgumentException(
                    "Appointment date cannot be in the past");
        }

        if (date.equals(LocalDate.now())
                && LocalDateTime.of(date, time).isBefore(LocalDateTime.now())) {
            throw new IllegalArgumentException(
                    "Appointment time cannot be in the past");
        }
    }

    private String clean(String value) {
        return value == null || value.trim().isEmpty()
                ? null
                : value.trim();
    }
}
