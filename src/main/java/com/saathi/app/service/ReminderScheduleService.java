
package com.saathi.app.service;

import com.saathi.app.dto.ReminderScheduleRequest;
import com.saathi.app.entity.ReminderSchedule;
import com.saathi.app.entity.User;
import com.saathi.app.repository.ReminderScheduleRepository;
import com.saathi.app.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeParseException;
import java.util.List;

@Service
public class ReminderScheduleService {

    private final ReminderScheduleRepository scheduleRepository;
    private final UserRepository userRepository;

    public ReminderScheduleService(
            ReminderScheduleRepository scheduleRepository,
            UserRepository userRepository) {
        this.scheduleRepository = scheduleRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public ReminderSchedule save(ReminderScheduleRequest request) {

        if (request.getUserId() == null) {
            throw new IllegalArgumentException("User ID is required.");
        }

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found."));

        String category = validateText(
                request.getCategory(), 40, "Category");

        String title = validateText(
                request.getTitle(), 150, "Title");

        LocalTime time = parseTime(request.getReminderTime());
        LocalDate date = parseDate(request.getReminderDate());

        validateDate(date);

        ReminderSchedule schedule = new ReminderSchedule(
                user, category.toUpperCase(), title, time);

                schedule.setNotes(request.getNotes());
        schedule.setReminderDate(date);

        if (request.getEnabled() != null) {
            schedule.setEnabled(request.getEnabled());
        }

        return scheduleRepository.save(schedule);
    }

    public List<ReminderSchedule> getSchedules(Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new IllegalArgumentException("User not found."));

        return scheduleRepository.findByUserOrderByReminderTimeAsc(user);
    }

    @Transactional
    public ReminderSchedule update(
            Long scheduleId,
            ReminderScheduleRequest request) {

        ReminderSchedule schedule = scheduleRepository.findById(scheduleId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Schedule not found."));

        if (request.getUserId() == null ||
                !schedule.getUser().getId().equals(request.getUserId())) {
            throw new IllegalArgumentException("Not your reminder schedule.");
        }

        if (request.getCategory() != null) {
            schedule.setCategory(
                    validateText(request.getCategory(), 40, "Category")
                            .toUpperCase());
        }

        if (request.getTitle() != null) {
            schedule.setTitle(
                    validateText(request.getTitle(), 150, "Title"));
        }

        if (request.getReminderTime() != null) {
            schedule.setReminderTime(
                    parseTime(request.getReminderTime()));
        }

        if (request.getNotes() != null) {
    schedule.setNotes(request.getNotes());
}

        if (request.getReminderDate() != null) {
            LocalDate date = parseDate(request.getReminderDate());
            validateDate(date);
            schedule.setReminderDate(date);
        }

        if (request.getEnabled() != null) {
            schedule.setEnabled(request.getEnabled());
        }

        // Allow an updated schedule to trigger again.
        schedule.setLastTriggeredDate(null);

        return scheduleRepository.save(schedule);
    }

    @Transactional
    public void delete(Long scheduleId, Long userId) {

        ReminderSchedule schedule = scheduleRepository.findById(scheduleId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Schedule not found."));

        if (!schedule.getUser().getId().equals(userId)) {
            throw new IllegalArgumentException("Not your reminder schedule.");
        }

        scheduleRepository.delete(schedule);
    }

    private LocalTime parseTime(String value) {

        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException("Reminder time is required.");
        }

        try {
            return LocalTime.parse(value.trim());
        } catch (DateTimeParseException ex) {
            throw new IllegalArgumentException(
                    "Invalid time. Use HH:mm format.");
        }
    }

    private LocalDate parseDate(String value) {

        if (value == null || value.isBlank()) {
            return null;
        }

        try {
            return LocalDate.parse(value.trim());
        } catch (DateTimeParseException ex) {
            throw new IllegalArgumentException(
                    "Invalid date. Use yyyy-MM-dd format.");
        }
    }

    private void validateDate(LocalDate date) {

        if (date != null && date.isBefore(LocalDate.now(
                java.time.ZoneId.of("Asia/Kolkata")))) {
            throw new IllegalArgumentException(
                    "Reminder date cannot be in the past.");
        }
    }

    private String validateText(
            String value, int max, String field) {

        if (value == null || value.isBlank()) {
            throw new IllegalArgumentException(field + " is required.");
        }

        String cleaned = value.trim();

        if (cleaned.length() > max) {
            throw new IllegalArgumentException(
                    field + " cannot exceed " + max + " characters.");
        }

        return cleaned;
    }
}
